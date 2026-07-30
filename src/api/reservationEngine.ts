import { addHours, format, parse, isWeekend, isSameDay } from 'date-fns';
import { adminDb as db } from '../lib/firebase-admin';

export interface PricingConfig {
  peakHourMultiplier: number;
  weekendMultiplier: number;
  holidayMultiplier: number;
  peakHours: { start: number; end: number }; // hour in 24h format
}

const DEFAULT_CONFIG: PricingConfig = {
  peakHourMultiplier: 1.2,
  weekendMultiplier: 1.5,
  holidayMultiplier: 2.0,
  peakHours: { start: 17, end: 22 }
};

export async function calculateReservationPrice(
  userId: string,
  courtId: string,
  date: string,
  startTime: string,
  duration: number,
  promoCodeId?: string
) {
  const userDoc = await db.collection('users').doc(userId).get();
  const courtDoc = await db.collection('courts').doc(courtId).get();
  
  if (!userDoc.exists || !courtDoc.exists) throw new Error('User or Court not found');
  
  const userData = userDoc.data()!;
  const courtData = courtDoc.data()!;
  const baseRate = courtData.hourlyRate;
  
  let totalPrice = 0;
  const startDateTime = parse(`${date} ${startTime}`, 'yyyy-MM-dd HH:mm', new Date());
  
  // Calculate price per hour
  for (let i = 0; i < duration; i++) {
    const currentHour = addHours(startDateTime, i);
    let hourPrice = baseRate;
    
    // 1. Weekend Pricing
    if (isWeekend(currentHour)) {
      hourPrice *= DEFAULT_CONFIG.weekendMultiplier;
    }
    
    // 2. Peak Hour Pricing
    const hour = currentHour.getHours();
    if (hour >= DEFAULT_CONFIG.peakHours.start && hour < DEFAULT_CONFIG.peakHours.end) {
      hourPrice *= DEFAULT_CONFIG.peakHourMultiplier;
    }
    
    // 3. Holiday Pricing (Mock check - in real app, query a holidays collection)
    // if (isHoliday(currentHour)) hourPrice *= DEFAULT_CONFIG.holidayMultiplier;
    
    totalPrice += hourPrice;
  }
  
  // 4. Membership Discount
  if (userData.membershipId) {
    const membership = await db.collection('memberships').doc(userData.membershipId).get();
    if (membership.exists) {
      const mData = membership.data()!;
      // Assuming benefits include a discount percentage
      const discount = mData.discountPercentage || 0;
      totalPrice *= (1 - (discount / 100));
    }
  }
  
  // 5. Promo Code
  if (promoCodeId) {
    const promo = await db.collection('promoCodes').doc(promoCodeId).get();
    if (promo.exists) {
      const pData = promo.data()!;
      if (pData.discountType === 'percentage') {
        totalPrice *= (1 - (pData.value / 100));
      } else {
        totalPrice -= pData.value;
      }
    }
  }
  
  return Math.max(0, totalPrice);
}

export async function checkAvailability(
  courtId: string,
  date: string,
  startTime: string,
  duration: number
) {
  const startDateTime = parse(`${date} ${startTime}`, 'yyyy-MM-dd HH:mm', new Date());
  const endDateTime = addHours(startDateTime, duration);
  
  // 1. Check Operating Hours
  const dayOfWeek = startDateTime.getDay();
  const hoursSnap = await db.collection('courts').doc(courtId).collection('operatingHours')
    .where('dayOfWeek', '==', dayOfWeek).get();
    
  if (!hoursSnap.empty) {
    const hours = hoursSnap.docs[0].data();
    if (hours.isClosed) return { available: false, reason: 'Court is closed on this day' };
    
    const openTime = parse(`${date} ${hours.openTime}`, 'yyyy-MM-dd HH:mm', new Date());
    const closeTime = parse(`${date} ${hours.closeTime}`, 'yyyy-MM-dd HH:mm', new Date());
    
    if (startDateTime < openTime || endDateTime > closeTime) {
      return { available: false, reason: `Outside operating hours (${hours.openTime} - ${hours.closeTime})` };
    }
  }
  
  // 2. Check Maintenance
  const maintenanceSnap = await db.collection('courts').doc(courtId).collection('maintenance').get();
  for (const doc of maintenanceSnap.docs) {
    const m = doc.data();
    const mStart = new Date(m.startDate);
    const mEnd = new Date(m.endDate);
    
    if ((startDateTime >= mStart && startDateTime < mEnd) || 
        (endDateTime > mStart && endDateTime <= mEnd)) {
      return { available: false, reason: `Court under maintenance: ${m.reason}` };
    }
  }
  
  // 3. Check Double Booking
  const reservationsSnap = await db.collection('reservations')
    .where('courtId', '==', courtId)
    .where('date', '==', date)
    .where('status', '!=', 'cancelled')
    .get();
    
  for (const doc of reservationsSnap.docs) {
    const r = doc.data();
    const rStart = parse(`${r.date} ${r.startTime}`, 'yyyy-MM-dd HH:mm', new Date());
    const rEnd = addHours(rStart, r.duration);
    
    if ((startDateTime >= rStart && startDateTime < rEnd) || 
        (endDateTime > rStart && endDateTime <= rEnd)) {
      return { available: false, reason: 'Time slot already booked' };
    }
  }
  
  return { available: true };
}


import React, { useState } from 'react';
import { Calendar, Clock, CreditCard, Ticket, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { api } from '../lib/api';
import { Court } from '../types';
import { appConfig } from '@/config/appConfig';

interface BookingModalProps {
  court: Court;
  onClose: () => void;
}

export function BookingModal({ court, onClose }: BookingModalProps) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('09:00');
  const [duration, setDuration] = useState(1);
  const [promoCode, setPromoCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1); // 1: Details, 2: Confirmation
  const [reservation, setReservation] = useState<any>(null);

  const handleBooking = async () => {
    setLoading(true);
    setError('');
    try {
      let promoCodeId = undefined;
      if (promoCode) {
        const promo = await api.promoCodes.validate(promoCode);
        promoCodeId = promo.id;
      }

      const res = await api.reservations.create({
        courtId: court.id,
        date,
        startTime: time,
        duration,
        promoCodeId
      });
      setReservation(res);
      setStep(2);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const [referenceNo, setReferenceNo] = useState('');
  const [proofUrl, setProofUrl] = useState('');

  const handleSubmitProof = async () => {
    if (!referenceNo || !proofUrl) {
      setError('Please provide reference number and proof of payment');
      return;
    }
    setLoading(true);
    try {
      await api.payments.submitProof({
        reservationId: reservation.id,
        referenceNo,
        proofImageUrl: proofUrl
      });
      setStep(3); // Success/Pending state
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
      >
        <div className="bg-neutral-900 p-8 text-white">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold">
                {step === 1 ? 'Configure Booking' : step === 2 ? 'Payment Details' : 'Booking Submitted'}
              </h2>
              <p className="text-neutral-400 mt-1">{court.name} • {court.type}</p>
            </div>
            <button onClick={onClose} className="text-neutral-400 hover:text-white transition-colors">
              <CheckCircle2 className="w-6 h-6 rotate-45" />
            </button>
          </div>
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                      <input 
                        type="date" 
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-neutral-900 focus:border-transparent outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">Start Time</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                      <input 
                        type="time" 
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-neutral-900 focus:border-transparent outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">Duration (Hours)</label>
                  <select 
                    value={duration}
                    onChange={(e) => setDuration(parseInt(e.target.value))}
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-neutral-900 focus:border-transparent outline-none appearance-none"
                  >
                    {[1, 2, 3, 4].map(h => <option key={h} value={h}>{h} Hour{h > 1 ? 's' : ''}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">Promo Code</label>
                  <div className="relative">
                    <Ticket className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                    <input 
                      type="text" 
                      placeholder="Enter code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      className="w-full pl-12 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-neutral-900 focus:border-transparent outline-none"
                    />
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-3 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    {error}
                  </div>
                )}

                <button 
                  onClick={handleBooking}
                  disabled={loading || !date}
                  className="w-full py-4 bg-neutral-900 text-white rounded-xl font-bold hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-[0.98]"
                >
                  {loading ? 'Checking Availability...' : 'Proceed to Payment'}
                </button>
              </motion.div>
            ) : step === 2 ? (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100 flex items-center gap-6">
                  <div className="w-20 h-20 bg-white rounded-xl shadow-sm flex items-center justify-center p-2">
                    {/* Placeholder for GCash QR - in production use real asset */}
                    <div className="w-full h-full bg-blue-600 rounded flex items-center justify-center text-[10px] text-white font-black">GCASH QR</div>
                  </div>
                  <div>
                    <p className="text-xs font-black text-blue-600 uppercase tracking-widest">GCash Number</p>
                    <p className="text-xl font-bold text-neutral-900">{appConfig.payments.gcashAccountNumber || "Set GCash number"}</p>
                    <p className="text-sm text-neutral-500 mt-0.5">Account: {appConfig.payments.gcashAccountName}</p>
                  </div>
                </div>

                <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-100 space-y-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Amount</span>
                    <span>₱{reservation.totalPrice.toLocaleString()}</span>
                  </div>
                  
                  <div className="space-y-4 pt-4 border-t border-neutral-200">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400">GCash Reference Number</label>
                      <input 
                        type="text" 
                        placeholder="13-digit number"
                        value={referenceNo}
                        onChange={(e) => setReferenceNo(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-neutral-200 rounded-xl focus:ring-2 focus:ring-neutral-900 outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Receipt Screenshot URL</label>
                      <input 
                        type="text" 
                        placeholder="https://imgur.com/..."
                        value={proofUrl}
                        onChange={(e) => setProofUrl(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-neutral-200 rounded-xl focus:ring-2 focus:ring-neutral-900 outline-none"
                      />
                      <p className="text-[10px] text-neutral-400 italic">Please upload your receipt to a service like Imgur and paste the link here.</p>
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-3 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    {error}
                  </div>
                )}

                <button 
                  onClick={handleSubmitProof}
                  disabled={loading || !referenceNo || !proofUrl}
                  className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all transform active:scale-[0.98] disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Confirm Payment Submission'}
                </button>
                
                <button onClick={() => setStep(1)} className="w-full py-2 text-neutral-400 font-medium text-sm">Change Booking Details</button>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-6"
              >
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Verification Pending</h3>
                  <p className="text-neutral-500 leading-relaxed">
                    We've received your payment details. An admin will verify your GCash transfer shortly. 
                    You'll be notified once confirmed!
                  </p>
                </div>
                <button 
                  onClick={onClose}
                  className="w-full py-4 bg-neutral-900 text-white rounded-xl font-bold"
                >
                  Return to Dashboard
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}



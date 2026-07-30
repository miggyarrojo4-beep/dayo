import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ChevronLeft, Star, MapPin, Activity, Zap, ShieldCheck, 
  Calendar, Clock, AlertCircle, CheckCircle2, ChevronRight 
} from 'lucide-react';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

export const CourtDetails = ({ court, setView, onBook }: { court: any, setView: (v: string) => void, onBook: (c: any) => void }) => {
  const [availability, setAvailability] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (court) loadAvailability();
  }, [court, selectedDate]);

  const loadAvailability = async () => {
    setLoading(true);
    try {
      const data = await api.reservations.getAvailability(court.id, selectedDate);
      setAvailability(data.slots || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!court) return null;

  return (
    <div className="pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-8">
        <button 
          onClick={() => setView('courts')}
          className="flex items-center gap-2 text-neutral-400 font-bold mb-12 hover:text-neutral-900 transition-colors group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back to all arenas
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Info & Details */}
          <div className="lg:col-span-7 space-y-16">
            <div className="space-y-8">
              <div className="flex flex-wrap gap-3">
                <Badge className="bg-neutral-900 text-white border-none font-black text-[10px] uppercase tracking-widest px-4 py-2 rounded-xl">
                  {court.type}
                </Badge>
                <Badge className="bg-emerald-50 text-emerald-600 border-none font-black text-[10px] uppercase tracking-widest px-4 py-2 rounded-xl">
                  Open Now
                </Badge>
              </div>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85]">{court.name}</h1>
              <div className="flex flex-wrap items-center gap-8 pt-4">
                <div className="flex items-center gap-3 text-neutral-500 font-medium text-lg">
                  <MapPin className="w-6 h-6 text-neutral-400" />
                  {court.location || 'Brgy. Mulay, Calauag, Quezon, Philippines'}
                </div>
                <div className="flex items-center gap-2 font-black text-lg bg-amber-50 text-amber-700 px-4 py-2 rounded-2xl">
                  <Star className="w-5 h-5 fill-current" />
                  4.9 (120 Reviews)
                </div>
              </div>
            </div>

            <div className="aspect-[16/9] rounded-[48px] overflow-hidden bg-neutral-100 shadow-2xl border border-neutral-100">
              <img 
                src={court.image || "https://images.unsplash.com/photo-1544105072-82362c648766?q=80&w=2070&auto=format&fit=crop"} 
                className="w-full h-full object-cover"
                alt={court.name}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <h3 className="text-3xl font-black tracking-tight">The Pickleball Court</h3>
                <p className="text-neutral-500 font-medium text-lg leading-relaxed">
                  Our {court.name} features tournament-grade cushioned acrylic flooring, USA Pickleball specification court lines, regulation heavy-duty nets, and glare-free high-intensity LED lighting. Designed for casual matches, drills, and competitive pickleball play.
                </p>
                <div className="space-y-4 pt-4">
                  {[
                    "USAPA official court dimensions",
                    "Advanced shock-absorbing cushioned acrylic surface",
                    "Professional glare-free LED lighting",
                    "Dedicated spectator viewing deck"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 font-bold text-neutral-900">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-3xl font-black tracking-tight">Amenities</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: ShieldCheck, label: "Locker Rooms" },
                    { icon: Activity, label: "Showers" },
                    { icon: Zap, label: "Energy Drinks" },
                    { icon: Clock, label: "Free Parking" },
                    { icon: ShieldCheck, label: "Pro Shop" },
                    { icon: Activity, label: "Wi-Fi" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-neutral-50 rounded-3xl border border-neutral-100">
                      <item.icon className="w-5 h-5 text-neutral-400" />
                      <span className="font-bold text-sm">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Booking Widget */}
          <div className="lg:col-span-5">
            <div className="sticky top-40 space-y-8">
              <Card className="rounded-[48px] border-none shadow-3xl bg-white overflow-hidden p-10">
                <CardContent className="p-0 space-y-10">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest text-neutral-400 mb-2">Hourly Rate</p>
                      <h3 className="text-5xl font-black tracking-tighter">₱{court.basePrice || 450}</h3>
                    </div>
                    <Badge className="bg-emerald-50 text-emerald-600 font-bold mb-2">Available Today</Badge>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Select Date</label>
                      <Input 
                        type="date" 
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="h-16 px-6 rounded-2xl border-neutral-100 bg-neutral-50 font-bold"
                      />
                    </div>

                    <div className="space-y-4">
                      <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Available Slots</label>
                      <div className="grid grid-cols-3 gap-3">
                        {availability.length === 0 ? (
                          <div className="col-span-3 py-10 text-center bg-neutral-50 rounded-3xl border border-dashed border-neutral-200">
                            <p className="text-neutral-400 font-bold text-sm">No slots available for this date.</p>
                          </div>
                        ) : (
                          availability.map((slot, i) => (
                            <button
                              key={i}
                              disabled={!slot.available}
                              className={cn(
                                "h-14 rounded-2xl font-black text-sm transition-all border",
                                slot.available 
                                  ? "bg-white border-neutral-100 text-neutral-900 hover:border-neutral-900 hover:scale-105" 
                                  : "bg-neutral-50 border-transparent text-neutral-300 cursor-not-allowed"
                              )}
                            >
                              {slot.time}
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6">
                    <Button 
                      onClick={() => onBook(court)}
                      className="w-full h-20 bg-neutral-900 text-white rounded-3xl font-black text-xl hover:scale-105 transition-all shadow-2xl shadow-neutral-200"
                    >
                      Continue to Booking
                      <ChevronRight className="ml-2 w-6 h-6" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-4 p-6 bg-amber-50 rounded-3xl text-amber-700">
                    <AlertCircle className="w-6 h-6 shrink-0" />
                    <p className="text-sm font-bold leading-relaxed">
                      Elite members get 20% off all bookings. <button className="underline">Join now</button>
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Related Info */}
              <div className="p-8 bg-neutral-50 rounded-[40px] border border-neutral-100 space-y-4">
                <h4 className="font-black tracking-tight">Booking Policy</h4>
                <div className="space-y-3">
                  {[
                    "Cancellations must be made 24h prior",
                    "Please bring proper indoor sports shoes",
                    "Max 15 players per court per hour"
                  ].map((p, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-neutral-500 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-neutral-300" />
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

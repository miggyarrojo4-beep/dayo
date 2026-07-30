import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, CheckCircle2, CreditCard, Clock, MapPin, AlertCircle, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';

export const BookingPage = ({ court, setView }: { court: any, setView: (v: string) => void }) => {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentProof, setPaymentProof] = useState<File | null>(null);

  if (!court) return null;

  const handleBooking = async () => {
    setLoading(true);
    try {
      // Simulate booking process
      await new Promise(resolve => setTimeout(resolve, 2000));
      setStep(4);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-32 max-w-7xl mx-auto px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left: Progress & Form */}
        <div className="lg:col-span-8 space-y-12">
          <div className="flex items-center gap-4 mb-8">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-black text-sm transition-all",
                  step >= s ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-400"
                )}>
                  {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
                </div>
                {s < 4 && <div className={cn("w-12 h-1 bg-neutral-100 rounded-full overflow-hidden", step > s && "bg-neutral-900")} />}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-10">
                <div className="space-y-4">
                  <h2 className="text-5xl font-black tracking-tighter">SELECT YOUR TIME</h2>
                  <p className="text-neutral-500 font-medium text-lg">Pick a date and time slot that works best for your match.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Date</label>
                    <Input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="h-16 px-6 rounded-2xl bg-neutral-50 border-neutral-100 font-bold" />
                  </div>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'].map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedSlot(time)}
                      className={cn(
                        "h-16 rounded-2xl font-black text-sm border transition-all",
                        selectedSlot === time ? "bg-neutral-900 text-white border-neutral-900 shadow-xl" : "bg-white border-neutral-100 text-neutral-600 hover:border-neutral-900"
                      )}
                    >
                      {time}
                    </button>
                  ))}
                </div>
                <div className="pt-8 flex justify-end">
                  <Button 
                    disabled={!selectedSlot}
                    onClick={() => setStep(2)}
                    className="h-16 px-12 bg-neutral-900 text-white rounded-2xl font-black hover:scale-105 transition-all"
                  >
                    Continue to Details
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-10">
                <div className="space-y-4">
                  <h2 className="text-5xl font-black tracking-tighter">WHO'S PLAYING?</h2>
                  <p className="text-neutral-500 font-medium text-lg">Confirm your personal details for this booking.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Full Name</label>
                    <Input defaultValue={user?.name} className="h-16 px-6 rounded-2xl bg-neutral-50 border-neutral-100 font-bold" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Email</label>
                    <Input defaultValue={user?.email} className="h-16 px-6 rounded-2xl bg-neutral-50 border-neutral-100 font-bold" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Phone</label>
                    <Input placeholder="+63 9XX XXX XXXX" className="h-16 px-6 rounded-2xl bg-neutral-50 border-neutral-100 font-bold" />
                  </div>
                </div>
                <div className="pt-8 flex justify-between">
                  <Button variant="ghost" onClick={() => setStep(1)} className="h-16 font-black text-neutral-400 hover:text-neutral-900">Go Back</Button>
                  <Button 
                    onClick={() => setStep(3)}
                    className="h-16 px-12 bg-neutral-900 text-white rounded-2xl font-black hover:scale-105 transition-all"
                  >
                    Continue to Payment
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-10">
                <div className="space-y-4">
                  <h2 className="text-5xl font-black tracking-tighter">PAYMENT</h2>
                  <p className="text-neutral-500 font-medium text-lg">Secure your booking via GCash or Bank Transfer.</p>
                </div>
                <div className="p-10 bg-neutral-50 rounded-[40px] border border-neutral-100 space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center text-white font-black text-xl italic">G</div>
                      <div>
                        <h4 className="font-black text-xl">GCash Transfer</h4>
                        <p className="text-neutral-500 font-medium">0917 123 4567 • DAYO'S KITCHEN</p>
                      </div>
                    </div>
                    <Badge className="bg-blue-50 text-blue-600 border-none font-black px-4 py-2">Instant</Badge>
                  </div>
                  <div className="space-y-4 pt-4 border-t border-neutral-100">
                    <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Upload Receipt (Screenshot)</label>
                    <div className="h-32 border-2 border-dashed border-neutral-200 rounded-3xl flex items-center justify-center bg-white group hover:border-neutral-900 transition-colors cursor-pointer relative overflow-hidden">
                      <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => setPaymentProof(e.target.files?.[0] || null)} />
                      {paymentProof ? (
                        <div className="flex items-center gap-3 text-emerald-500 font-bold">
                          <CheckCircle2 className="w-6 h-6" />
                          {paymentProof.name}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-1 text-neutral-400 group-hover:text-neutral-900 transition-colors">
                          <AlertCircle className="w-6 h-6" />
                          <span className="font-bold">Click to upload receipt</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="pt-8 flex justify-between">
                  <Button variant="ghost" onClick={() => setStep(2)} className="h-16 font-black text-neutral-400 hover:text-neutral-900">Go Back</Button>
                  <Button 
                    disabled={!paymentProof || loading}
                    onClick={handleBooking}
                    className="h-16 px-12 bg-neutral-900 text-white rounded-2xl font-black hover:scale-105 transition-all shadow-2xl shadow-neutral-200"
                  >
                    {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Confirm Reservation"}
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-20 space-y-8">
                <div className="w-32 h-32 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-10">
                  <CheckCircle2 className="w-16 h-16" />
                </div>
                <div className="space-y-4">
                  <h2 className="text-5xl font-black tracking-tighter">BOOKING RECEIVED!</h2>
                  <p className="text-xl text-neutral-500 font-medium max-w-md mx-auto">
                    Your reservation for {court.name} is now pending verification. We'll notify you once it's confirmed.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                  <Button onClick={() => setView('dashboard')} className="h-16 px-12 bg-neutral-900 text-white rounded-2xl font-black">Go to Dashboard</Button>
                  <Button variant="outline" onClick={() => setView('home')} className="h-16 px-12 border-neutral-200 rounded-2xl font-black">Back to Home</Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Summary */}
        <div className="lg:col-span-4">
          <div className="sticky top-40">
            <Card className="rounded-[40px] border-none shadow-3xl bg-white overflow-hidden p-10">
              <CardContent className="p-0 space-y-10">
                <div className="space-y-6">
                  <h4 className="text-xs font-black uppercase tracking-[0.2em] text-neutral-400">Order Summary</h4>
                  <div className="flex gap-4">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-neutral-100 shrink-0">
                      <img src={court.image} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h5 className="font-black text-xl tracking-tight leading-tight mb-2">{court.name}</h5>
                      <div className="flex items-center gap-2 text-sm text-neutral-400 font-bold">
                        <MapPin className="w-4 h-4" />
                        Main Complex
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6 pt-10 border-t border-neutral-50">
                  <div className="flex justify-between items-center text-sm font-bold">
                    <span className="text-neutral-400">Date</span>
                    <span className="text-neutral-900">{new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-bold">
                    <span className="text-neutral-400">Time Slot</span>
                    <span className="text-neutral-900">{selectedSlot || '--:--'}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-bold">
                    <span className="text-neutral-400">Duration</span>
                    <span className="text-neutral-900">1 Hour</span>
                  </div>
                </div>

                <div className="pt-10 border-t border-neutral-100 flex justify-between items-end">
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-neutral-400 mb-2">Total Price</p>
                    <p className="text-4xl font-black tracking-tighter">₱{court.basePrice || 450}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

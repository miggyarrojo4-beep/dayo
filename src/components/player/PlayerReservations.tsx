import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Clock, MapPin, MoreVertical, CreditCard, ChevronRight } from 'lucide-react';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';

export const PlayerReservations = () => {
  const [reservations, setReservations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = async () => {
    setLoading(true);
    try {
      const data = await api.reservations.list();
      setReservations(data.reservations);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const upcoming = reservations.filter(r => ['confirmed', 'pending_verification', 'pending'].includes(r.status));
  const history = reservations.filter(r => ['completed', 'cancelled'].includes(r.status));

  const ReservationCard = ({ reservation, key }: { reservation: any, key?: any }) => (
    <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white mb-4 hover:shadow-md transition-all">
      <CardContent className="p-8 flex flex-col md:flex-row md:items-center gap-8">
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-2">
            <Badge className={cn(
              "border-none font-black text-[10px] uppercase tracking-widest px-2.5 py-1",
              reservation.status === 'confirmed' ? "bg-emerald-50 text-emerald-700" :
              reservation.status === 'pending_verification' ? "bg-amber-50 text-amber-700" :
              reservation.status === 'cancelled' ? "bg-red-50 text-red-700" :
              "bg-neutral-100 text-neutral-500"
            )}>
              {reservation.status.replace('_', ' ')}
            </Badge>
            <h4 className="font-bold text-lg text-neutral-900">{reservation.courtId}</h4>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-neutral-50 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-neutral-400" />
              </div>
              <div>
                <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Date</p>
                <p className="text-sm font-bold text-neutral-900">{reservation.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-neutral-50 flex items-center justify-center">
                <Clock className="w-5 h-5 text-neutral-400" />
              </div>
              <div>
                <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Time</p>
                <p className="text-sm font-bold text-neutral-900">{reservation.startTime} • {reservation.duration}h</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-neutral-50 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-neutral-400" />
              </div>
              <div>
                <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Amount</p>
                <p className="text-sm font-bold text-neutral-900">₱{reservation.totalPrice.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex gap-2">
          {reservation.status === 'pending' && (
            <Button className="bg-neutral-900 text-white rounded-2xl h-14 px-8 font-bold">
              Complete Payment
            </Button>
          )}
          <Button variant="outline" className="rounded-2xl h-14 px-8 font-bold border-neutral-100">
            Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">My Bookings</h2>
          <p className="text-sm text-neutral-500">Manage your court reservations and history.</p>
        </div>
        <Button className="bg-neutral-900 text-white font-bold rounded-xl h-12 px-6">
          Book New Court
        </Button>
      </div>

      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="bg-neutral-100 p-1.5 rounded-2xl mb-8">
          <TabsTrigger value="upcoming" className="rounded-xl px-8 py-2.5 font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Upcoming</TabsTrigger>
          <TabsTrigger value="history" className="rounded-xl px-8 py-2.5 font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">History</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming">
          {loading ? (
            <div className="py-20 text-center text-neutral-400">Loading your games...</div>
          ) : upcoming.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-[32px] border border-neutral-100">
              <p className="text-neutral-400 font-bold mb-4">No upcoming reservations.</p>
              <Button variant="outline" className="rounded-xl font-bold">Browse Available Courts</Button>
            </div>
          ) : (
            upcoming.map(res => <ReservationCard key={res.id} reservation={res} />)
          )}
        </TabsContent>

        <TabsContent value="history">
           {loading ? (
            <div className="py-20 text-center text-neutral-400">Loading history...</div>
          ) : history.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-[32px] border border-neutral-100">
              <p className="text-neutral-400 font-bold">No past reservations found.</p>
            </div>
          ) : (
            history.map(res => <ReservationCard key={res.id} reservation={res} />)
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

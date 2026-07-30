import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api';
import { Calendar, CreditCard, Activity, TrendingUp, ChevronRight, MapPin, Clock, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export const PlayerDashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [upcoming, setUpcoming] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.reservations.list().then(res => {
      const active = res.reservations.filter((r: any) => 
        r.status === 'confirmed' || r.status === 'pending_verification'
      );
      setUpcoming(active.slice(0, 2));
      setStats({
        totalBookings: res.reservations.length,
        hoursPlayed: res.reservations.reduce((acc: number, r: any) => acc + (r.duration || 0), 0),
        upcomingGames: active.length,
        spent: res.reservations.reduce((acc: number, r: any) => acc + (r.totalPrice || 0), 0)
      });
    }).catch(err => {
      console.error('Dashboard load error:', err);
    }).finally(() => {
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-neutral-400" />
      </div>
    );
  }

  const statCards = [
    { label: 'Upcoming Games', value: stats?.upcomingGames || 0, icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Hours Played', value: stats?.hoursPlayed || 0, icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Total Bookings', value: stats?.totalBookings || 0, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Total Spent', value: `₱${stats?.spent?.toLocaleString() || 0}`, icon: CreditCard, color: 'text-neutral-900', bg: 'bg-neutral-100' },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-1">
        <h2 className="text-4xl font-black tracking-tighter">Welcome back!</h2>
        <p className="text-neutral-500 font-medium">Ready for your next game?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm rounded-[32px] overflow-hidden">
            <CardContent className="p-8">
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-6", stat.bg)}>
                <stat.icon className={cn("w-6 h-6", stat.color)} />
              </div>
              <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-3xl font-black tracking-tight">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-end">
            <h3 className="text-xl font-bold tracking-tight">Next Up</h3>
            <Button variant="ghost" className="text-neutral-400 font-bold hover:text-neutral-900">
              View Schedule <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <div className="space-y-4">
            {upcoming.length === 0 ? (
              <Card className="border-dashed border-2 border-neutral-200 bg-transparent rounded-[32px] p-12 text-center">
                <p className="text-neutral-400 font-bold">No upcoming games scheduled.</p>
              </Card>
            ) : upcoming.map((game: any) => (
              <Card key={game.id} className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8 flex flex-col md:flex-row md:items-center gap-8">
                  <div className="w-20 h-20 bg-neutral-100 rounded-[24px] flex flex-col items-center justify-center shrink-0">
                    <span className="text-[10px] font-black uppercase text-neutral-400">
                      {game.date ? new Date(game.date).toLocaleString('default', { month: 'short' }).toUpperCase() : 'GAME'}
                    </span>
                    <span className="text-2xl font-black">
                      {game.date ? new Date(game.date).getDate() : '--'}
                    </span>
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[10px] uppercase tracking-widest">
                        {game.status ? game.status.replace('_', ' ') : 'Booking'}
                      </Badge>
                      <h4 className="font-bold text-lg">{game.courtId}</h4>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm font-medium text-neutral-500">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" /> {game.startTime || 'Scheduled'} {game.duration ? `(${game.duration}h)` : ''}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" /> Dayo's Pickleball Court
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold tracking-tight">Recent Payments</h3>
          <Card className="border-none shadow-sm rounded-[32px] bg-white overflow-hidden">
            <CardContent className="p-8">
              {upcoming.length === 0 ? (
                <p className="text-sm font-bold text-neutral-400 text-center py-6">No recent payment transactions.</p>
              ) : (
                <div className="space-y-6">
                  {upcoming.map((p: any) => (
                    <div key={p.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-neutral-50 flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-neutral-400" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-neutral-900">Booking #{p.id.slice(-6)}</p>
                          <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">{p.date}</p>
                        </div>
                      </div>
                      <span className="text-sm font-black text-emerald-600">₱{(p.totalPrice || 0).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

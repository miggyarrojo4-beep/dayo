import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bell, Calendar, CreditCard, Star, Megaphone, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { api } from '@/lib/api';

export const PlayerNotifications = () => {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const data = await api.notifications.list();
      setNotifications(data.notifications || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const markAllRead = async () => {
    // Assuming there's a bulk read or we just update local state
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const IconMap: any = {
    booking: { icon: Calendar, bg: 'bg-blue-50', color: 'text-blue-600' },
    payment: { icon: CreditCard, bg: 'bg-emerald-50', color: 'text-emerald-600' },
    update: { icon: Megaphone, bg: 'bg-amber-50', color: 'text-amber-600' },
    default: { icon: Bell, bg: 'bg-neutral-50', color: 'text-neutral-600' }
  };

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-neutral-400" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Notifications</h2>
          <p className="text-sm text-neutral-500">Stay updated with your bookings and site news.</p>
        </div>
        <Button onClick={markAllRead} variant="ghost" className="text-neutral-400 font-bold hover:text-neutral-900">
          Mark all as read
        </Button>
      </div>

      <div className="bg-white rounded-[40px] border border-neutral-100 overflow-hidden shadow-sm">
        {notifications.length === 0 ? (
          <div className="p-20 text-center">
            <Bell className="w-12 h-12 text-neutral-100 mx-auto mb-4" />
            <p className="text-neutral-400 font-bold">No new notifications.</p>
          </div>
        ) : (
          <div className="divide-y divide-neutral-50">
            {notifications.map((n) => {
              const Config = IconMap[n.type] || IconMap.default;
              return (
                <div key={n.id} className={cn(
                  "p-8 flex gap-6 hover:bg-neutral-50/50 transition-colors group cursor-pointer",
                  !n.read && "bg-neutral-50/30"
                )}>
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110", Config.bg)}>
                    <Config.icon className={cn("w-6 h-6", Config.color)} />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-neutral-900">{n.title}</h4>
                        {!n.read && <div className="w-2 h-2 rounded-full bg-blue-500" />}
                      </div>
                      <span className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">
                        {n.createdAt ? new Date(n.createdAt._seconds * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Recently'}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-500 font-medium leading-relaxed max-w-2xl">{n.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

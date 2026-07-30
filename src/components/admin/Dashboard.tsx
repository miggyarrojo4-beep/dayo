import React, { useEffect, useState } from 'react';
import { DashboardStats } from './DashboardStats';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api';
import { Activity, CreditCard, Activity as ActivityIconIcon, ShieldAlert, TrendingUp, Users, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Dashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [recentActivities, setRecentActivities] = useState<any[]>([]);

  useEffect(() => {
    api.admin.stats().then(setStats);
    api.admin.auditLogs().then(logs => setRecentActivities(logs.slice(0, 5)));
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-black tracking-tighter">Overview</h2>
        <p className="text-sm text-neutral-500 font-medium">Here's what's happening with your facility today.</p>
      </div>

      <DashboardStats stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-sm rounded-[32px] overflow-hidden">
            <CardHeader className="bg-neutral-50/50 p-8">
              <CardTitle className="text-lg font-bold">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-6">
                {recentActivities.map((log, i) => (
                  <div key={log.id} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center shrink-0">
                      <ActivityIcon action={log.action} />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-bold text-neutral-900">
                        {log.action.replace('_', ' ').toUpperCase()} by Admin
                      </p>
                      <p className="text-xs text-neutral-500 font-medium italic">"{log.details}"</p>
                      <p className="text-[10px] text-neutral-400 font-black uppercase tracking-widest mt-1">
                        {log.timestamp ? new Date(log.timestamp._seconds * 1000).toLocaleString() : 'Just now'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-sm rounded-[32px] bg-neutral-900 text-white overflow-hidden">
            <CardContent className="p-8">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                <ShieldAlert className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">Attention Required</h3>
              <p className="text-sm text-neutral-400 font-medium mb-6">You have {stats?.pendingBookings || 0} manual payments waiting for verification.</p>
              <Button className="w-full bg-white text-neutral-900 font-black rounded-xl h-12">
                Verify Now
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-[32px] bg-emerald-600 text-white overflow-hidden">
            <CardContent className="p-8">
               <div className="flex justify-between items-start mb-6">
                 <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
               </div>
              <h3 className="text-xl font-bold mb-1">Growth Index</h3>
              <p className="text-sm text-emerald-100 font-medium">Your facility is performing above targets this month.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

const ActivityIcon = ({ action }: { action: string }) => {
  if (action.includes('payment')) return <CreditCard className="w-4 h-4 text-neutral-600" />;
  if (action.includes('user')) return <Users className="w-4 h-4 text-neutral-600" />;
  if (action.includes('reservation')) return <Calendar className="w-4 h-4 text-neutral-600" />;
  return <Activity className="w-4 h-4 text-neutral-600" />;
};

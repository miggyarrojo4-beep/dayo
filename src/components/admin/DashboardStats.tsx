import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, Users, Calendar, Activity } from 'lucide-react';

export const DashboardStats = ({ stats }: any) => {
  const items = [
    { label: 'Total Revenue', value: `₱${stats?.revenue?.toLocaleString()}`, icon: CreditCard, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Total Users', value: stats?.totalUsers, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Total Bookings', value: stats?.totalBookings, icon: Calendar, color: 'text-neutral-900', bg: 'bg-neutral-100' },
    { label: 'Pending Verifications', value: stats?.pendingBookings, icon: Activity, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((item, i) => (
        <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">
              {item.label}
            </CardTitle>
            <div className={`p-2 rounded-lg ${item.bg}`}>
              <item.icon className={`w-4 h-4 ${item.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black tracking-tight">{item.value || 0}</div>
            <p className="text-[10px] text-neutral-400 font-bold mt-1">
              Live facility metric
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

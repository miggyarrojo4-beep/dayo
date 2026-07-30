import React, { useState, useEffect } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Calendar as CalendarIcon } from 'lucide-react';
import { api } from '@/lib/api';

export const Analytics = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.admin.analytics().then(res => {
      setData(res.chartData);
      setLoading(false);
    });
  }, []);

  const totalRevenue = data.reduce((acc, curr) => acc + curr.revenue, 0);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Analytics</h2>
          <p className="text-sm text-neutral-500">Business performance and revenue insights.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-11 rounded-xl font-bold">
            <CalendarIcon className="w-4 h-4 mr-2" />
            Last 30 Days
          </Button>
          <Button className="h-11 bg-neutral-900 text-white rounded-xl font-bold">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm p-6 bg-white rounded-[32px]">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="text-sm font-black uppercase tracking-widest text-neutral-400">Total Revenue</CardTitle>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-4xl font-black tracking-tighter">₱{totalRevenue.toLocaleString()}</span>
            </div>
          </CardHeader>
          <CardContent className="px-0 h-[350px] mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#171717" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#171717" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#A3A3A3' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#A3A3A3' }}
                  tickFormatter={(val) => `₱${val}`}
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    fontSize: '12px',
                    fontWeight: 700
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#171717" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRev)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-none shadow-sm p-6 bg-white rounded-[32px]">
            <CardHeader className="px-0 pt-0">
              <CardTitle className="text-xs font-black uppercase tracking-widest text-neutral-400">Booking Velocity</CardTitle>
            </CardHeader>
            <CardContent className="px-0 h-[150px] mt-4">
               <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.slice(-7)}>
                  <Bar dataKey="revenue" fill="#f4f4f5" radius={[4, 4, 4, 4]} />
                  <Bar dataKey="revenue" fill="#171717" radius={[4, 4, 4, 4]} barSize={8} />
                </BarChart>
               </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

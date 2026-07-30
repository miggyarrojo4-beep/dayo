import React, { useState, useEffect } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Calendar, Filter, MoreVertical, CheckCircle2, XCircle } from 'lucide-react';
import { api } from '@/lib/api';

export const ReservationManagement = () => {
  const [reservations, setReservations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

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

  const filtered = reservations.filter(res => {
    if (statusFilter === 'all') return true;
    return res.status === statusFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Reservations</h2>
          <p className="text-sm text-neutral-500">Monitor and manage all court bookings.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="h-12 px-6 rounded-xl font-bold">
            <Calendar className="w-4 h-4 mr-2" />
            Calendar View
          </Button>
        </div>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <Input 
            placeholder="Search by reservation ID or user..." 
            className="pl-11 h-12 bg-white border-neutral-200 rounded-xl"
          />
        </div>
        <select 
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm font-bold outline-none"
        >
          <option value="all">All Status</option>
          <option value="confirmed">Confirmed</option>
          <option value="pending_verification">Pending Verification</option>
          <option value="pending">Pending Payment</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="bg-white rounded-[24px] border border-neutral-100 overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-neutral-50/50">
            <TableRow className="border-neutral-100">
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Booking ID</TableHead>
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Date & Time</TableHead>
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Court</TableHead>
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Price</TableHead>
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Status</TableHead>
              <TableHead className="py-6 px-6 text-right font-black uppercase text-[10px] tracking-widest text-neutral-400">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={6} className="h-32 text-center text-neutral-400">Loading...</TableCell></TableRow>
            ) : filtered.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="h-32 text-center text-neutral-400">No reservations found.</TableCell></TableRow>
            ) : filtered.map((res) => (
              <TableRow key={res.id} className="border-neutral-50 hover:bg-neutral-50/50 transition-colors">
                <TableCell className="py-4 px-6 font-mono text-xs font-bold">#{res.id.slice(-8)}</TableCell>
                <TableCell className="py-4 px-6">
                  <div className="flex flex-col">
                    <span className="font-bold text-neutral-900">{res.date}</span>
                    <span className="text-xs text-neutral-500 font-medium">{res.startTime} • {res.duration}h</span>
                  </div>
                </TableCell>
                <TableCell className="py-4 px-6 font-bold text-neutral-700">{res.courtId}</TableCell>
                <TableCell className="py-4 px-6 font-black text-neutral-900">₱{res.totalPrice.toLocaleString()}</TableCell>
                <TableCell className="py-4 px-6">
                  <Badge className={cn(
                    "border-none font-black text-[10px] uppercase tracking-widest px-2.5 py-1",
                    res.status === 'confirmed' ? "bg-emerald-50 text-emerald-700" :
                    res.status === 'pending_verification' ? "bg-amber-50 text-amber-700" :
                    "bg-neutral-100 text-neutral-500"
                  )}>
                    {res.status.replace('_', ' ')}
                  </Badge>
                </TableCell>
                <TableCell className="py-4 px-6 text-right">
                  <Button variant="ghost" size="icon" className="rounded-lg">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

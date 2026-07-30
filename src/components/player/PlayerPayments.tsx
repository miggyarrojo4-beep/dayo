import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Download, ExternalLink, ShieldCheck, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';

export const PlayerPayments = () => {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    setLoading(true);
    try {
      const res = await api.reservations.list();
      const list = res.reservations || [];
      setPayments(list);
    } catch (err) {
      console.error('Failed to load payments:', err);
    } finally {
      setLoading(false);
    }
  };

  const confirmedPayments = payments.filter((p: any) => p.status === 'confirmed' || p.status === 'completed');
  const totalSpent = confirmedPayments.reduce((sum: number, p: any) => sum + (p.totalPrice || 0), 0);
  const pendingCount = payments.filter((p: any) => p.status === 'pending_verification' || p.status === 'pending').length;

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Payments & Invoices</h2>
          <p className="text-sm text-neutral-500">Track your spending and download receipts.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm rounded-[32px] bg-emerald-600 text-white overflow-hidden">
          <CardContent className="p-8">
            <p className="text-xs font-black uppercase tracking-widest text-emerald-200 mb-2">Total Spent</p>
            <p className="text-4xl font-black tracking-tighter">₱{totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            <div className="mt-6 flex items-center gap-2 text-xs font-bold text-emerald-100">
              <ShieldCheck className="w-4 h-4" /> All verified bookings
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm rounded-[32px] bg-white overflow-hidden">
          <CardContent className="p-8">
            <p className="text-xs font-black uppercase tracking-widest text-neutral-400 mb-2">Active Credits</p>
            <p className="text-4xl font-black tracking-tighter">₱0.00</p>
            <Button variant="ghost" className="mt-4 h-10 px-0 font-bold text-neutral-900 flex items-center gap-2">
              Reload Account <ExternalLink className="w-4 h-4" />
            </Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm rounded-[32px] bg-white overflow-hidden">
          <CardContent className="p-8">
            <p className="text-xs font-black uppercase tracking-widest text-neutral-400 mb-2">Pending Actions</p>
            <p className="text-4xl font-black tracking-tighter">{pendingCount}</p>
            <p className="text-xs font-medium text-neutral-500 mt-4">
              {pendingCount > 0 ? 'Verification or payment pending' : 'No pending actions'}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="bg-white rounded-[40px] border border-neutral-100 overflow-hidden shadow-sm">
        <div className="p-8 border-b border-neutral-50 flex justify-between items-center">
          <h3 className="font-bold text-lg">Billing History</h3>
        </div>
        <Table>
          <TableHeader className="bg-neutral-50/50">
            <TableRow className="border-neutral-50">
              <TableHead className="py-6 px-8 font-black uppercase text-[10px] tracking-widest text-neutral-400">Booking ID</TableHead>
              <TableHead className="py-6 px-8 font-black uppercase text-[10px] tracking-widest text-neutral-400">Date</TableHead>
              <TableHead className="py-6 px-8 font-black uppercase text-[10px] tracking-widest text-neutral-400">Court ID</TableHead>
              <TableHead className="py-6 px-8 font-black uppercase text-[10px] tracking-widest text-neutral-400">Amount</TableHead>
              <TableHead className="py-6 px-8 font-black uppercase text-[10px] tracking-widest text-neutral-400">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} className="py-12 text-center text-neutral-400">
                  <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                  Loading billing history...
                </TableCell>
              </TableRow>
            ) : payments.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="py-12 text-center text-neutral-400 font-bold">
                  No payment records found.
                </TableCell>
              </TableRow>
            ) : (
              payments.map((p) => (
                <TableRow key={p.id} className="border-neutral-50 hover:bg-neutral-50/50 transition-colors">
                  <TableCell className="py-6 px-8 font-bold text-neutral-900">#{p.id.slice(-8)}</TableCell>
                  <TableCell className="py-6 px-8 text-sm text-neutral-500 font-medium">{p.date}</TableCell>
                  <TableCell className="py-6 px-8 text-sm font-bold text-neutral-700">{p.courtId}</TableCell>
                  <TableCell className="py-6 px-8 font-black text-neutral-900">₱{(p.totalPrice || 0).toLocaleString()}</TableCell>
                  <TableCell className="py-6 px-8">
                    <Badge className={cn(
                      "border-none font-black text-[10px] uppercase tracking-widest px-2.5 py-1",
                      p.status === 'confirmed' || p.status === 'completed' ? "bg-emerald-50 text-emerald-700" : 
                      p.status === 'pending_verification' ? "bg-amber-50 text-amber-700" :
                      "bg-neutral-100 text-neutral-500"
                    )}>
                      {p.status.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}


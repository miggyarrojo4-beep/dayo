import React, { useState, useEffect } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, ExternalLink, ShieldCheck, Clock } from 'lucide-react';
import { api } from '@/lib/api';

export const PaymentManagement = () => {
  const [pending, setPending] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPending();
  }, []);

  const loadPending = async () => {
    setLoading(true);
    try {
      const data = await api.admin.pendingPayments();
      setPending(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (id: string, action: 'approve' | 'reject') => {
    try {
      if (action === 'approve') {
        await api.payments.approve(id);
      } else {
        const reason = prompt('Reason for rejection:');
        if (!reason) return;
        await api.payments.reject(id, reason);
      }
      loadPending();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Payments</h2>
        <p className="text-sm text-neutral-500">Verify manual GCash transfers and monitor revenue.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {loading ? (
          <div className="col-span-2 py-20 text-center text-neutral-400 font-bold">Checking for pending payments...</div>
        ) : pending.length === 0 ? (
          <div className="col-span-2 py-20 bg-white rounded-[32px] border border-neutral-100 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4">
              <ShieldCheck className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold">Clear for takeoff!</h3>
            <p className="text-neutral-500 max-w-xs mt-1">There are no pending payments to verify at this time.</p>
          </div>
        ) : pending.map(pay => (
          <div key={pay.id} className="bg-white p-8 rounded-[32px] border border-neutral-100 shadow-sm space-y-6">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <Badge className="bg-blue-50 text-blue-700 border-none font-black text-[10px] uppercase tracking-widest px-2.5 mb-2">Manual GCash</Badge>
                <p className="text-xs font-black text-neutral-400 uppercase tracking-widest">Reference No.</p>
                <p className="text-xl font-bold tracking-tight">{pay.referenceNo}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-black text-neutral-400 uppercase tracking-widest">Amount</p>
                <p className="text-3xl font-black text-emerald-600">₱{pay.amount.toLocaleString()}</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <span className="text-xs font-black text-neutral-400 uppercase tracking-widest">Proof of Payment</span>
                <a href={pay.proofImageUrl} target="_blank" rel="noreferrer" className="text-xs font-bold text-neutral-900 flex items-center gap-1 hover:underline">
                  Open Original <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="aspect-video bg-neutral-50 rounded-2xl overflow-hidden border border-neutral-100 group cursor-zoom-in">
                <img src={pay.proofImageUrl} alt="Receipt" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button 
                onClick={() => handleAction(pay.id, 'approve')}
                className="flex-1 h-12 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-100"
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Verify & Approve
              </Button>
              <Button 
                onClick={() => handleAction(pay.id, 'reject')}
                variant="outline"
                className="flex-1 h-12 border-neutral-200 text-red-600 rounded-xl font-bold hover:bg-red-50 hover:text-red-700"
              >
                <XCircle className="w-4 h-4 mr-2" />
                Reject
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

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
import { Badge } from '@/components/ui/badge';
import { Search, History, User, Activity } from 'lucide-react';
import { api } from '@/lib/api';

export const AuditLogs = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.admin.auditLogs().then(data => {
      setLogs(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Audit Logs</h2>
          <p className="text-sm text-neutral-500">Track system activities and admin actions.</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
        <Input 
          placeholder="Filter logs by action, user or resource..." 
          className="pl-11 h-12 bg-white border-neutral-200 rounded-xl"
        />
      </div>

      <div className="bg-white rounded-[24px] border border-neutral-100 overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-neutral-50/50">
            <TableRow className="border-neutral-100">
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Timestamp</TableHead>
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">User</TableHead>
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Action</TableHead>
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Resource</TableHead>
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={5} className="h-32 text-center text-neutral-400">Loading logs...</TableCell></TableRow>
            ) : logs.length === 0 ? (
              <TableRow><TableCell colSpan={5} className="h-32 text-center text-neutral-400">No activity logs found.</TableCell></TableRow>
            ) : logs.map((log) => (
              <TableRow key={log.id} className="border-neutral-50 hover:bg-neutral-50/50 transition-colors">
                <TableCell className="py-4 px-6 text-xs text-neutral-500 font-mono">
                  {log.timestamp ? new Date(log.timestamp._seconds * 1000).toLocaleString() : 'N/A'}
                </TableCell>
                <TableCell className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-neutral-400" />
                    <span className="text-sm font-bold text-neutral-700">{log.userId.slice(-6)}</span>
                  </div>
                </TableCell>
                <TableCell className="py-4 px-6">
                  <Badge variant="secondary" className="bg-neutral-100 text-neutral-900 border-none font-black text-[10px] uppercase tracking-widest">
                    {log.action}
                  </Badge>
                </TableCell>
                <TableCell className="py-4 px-6 text-sm font-bold text-neutral-600">{log.resourceType}</TableCell>
                <TableCell className="py-4 px-6 text-sm text-neutral-500 font-medium italic">"{log.details}"</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

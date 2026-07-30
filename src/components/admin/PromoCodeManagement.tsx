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
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, Tag, Percent, Calendar } from 'lucide-react';

export const PromoCodeManagement = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Promo Codes</h2>
          <p className="text-sm text-neutral-500">Create and manage discount campaigns.</p>
        </div>
        <Button className="bg-neutral-900 text-white font-bold rounded-xl h-12 px-6">
          <Plus className="w-4 h-4 mr-2" />
          Create Promo
        </Button>
      </div>

      <div className="bg-white rounded-[24px] border border-neutral-100 overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-neutral-50/50">
            <TableRow className="border-neutral-100">
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Code</TableHead>
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Discount</TableHead>
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Usage</TableHead>
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Expiry</TableHead>
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Status</TableHead>
              <TableHead className="py-6 px-6 text-right font-black uppercase text-[10px] tracking-widest text-neutral-400">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="border-neutral-50">
              <TableCell className="py-6 px-6">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-neutral-400" />
                  <span className="font-black text-neutral-900 uppercase tracking-wider">SUMMER25</span>
                </div>
              </TableCell>
              <TableCell className="py-6 px-6">
                <div className="flex items-center gap-1 font-bold text-emerald-600">
                  <Percent className="w-3 h-3" />
                  25% OFF
                </div>
              </TableCell>
              <TableCell className="py-6 px-6">
                <div className="flex flex-col">
                  <span className="font-bold text-neutral-900">42 / 100</span>
                  <div className="w-24 h-1 bg-neutral-100 rounded-full mt-1">
                    <div className="h-full bg-neutral-900 w-[42%] rounded-full" />
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-6 px-6 text-sm text-neutral-500 font-medium">Aug 15, 2026</TableCell>
              <TableCell className="py-6 px-6">
                <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[10px] uppercase tracking-widest">Active</Badge>
              </TableCell>
              <TableCell className="py-6 px-6 text-right">
                <Button variant="ghost" size="icon" className="text-red-600 hover:bg-red-50">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DollarSign, Zap, Sun, Moon } from 'lucide-react';

export const PricingManagement = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Pricing</h2>
        <p className="text-sm text-neutral-500">Configure dynamic rates and peak hour surcharges.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
          <CardHeader className="p-8 bg-neutral-50/50">
            <div className="flex items-center gap-3">
              <Sun className="w-5 h-5 text-amber-500" />
              <CardTitle className="text-lg font-bold">Base Hourly Rates</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="grid gap-2">
              <Label className="text-xs font-black uppercase tracking-widest text-neutral-400">Regular Weekday (Per Hour)</Label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <Input defaultValue="350" className="h-12 pl-10 rounded-xl border-neutral-200" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label className="text-xs font-black uppercase tracking-widest text-neutral-400">Weekend / Holiday (Per Hour)</Label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <Input defaultValue="450" className="h-12 pl-10 rounded-xl border-neutral-200" />
              </div>
            </div>
            <Button className="w-full h-12 bg-neutral-900 text-white font-bold rounded-xl mt-4">Update Rates</Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
          <CardHeader className="p-8 bg-neutral-50/50">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-amber-500" />
              <CardTitle className="text-lg font-bold">Peak Hour Surcharge</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="grid gap-2">
              <Label className="text-xs font-black uppercase tracking-widest text-neutral-400">Time Range (Start - End)</Label>
              <div className="flex gap-2">
                <Input defaultValue="17:00" className="h-12 rounded-xl border-neutral-200" />
                <Input defaultValue="22:00" className="h-12 rounded-xl border-neutral-200" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label className="text-xs font-black uppercase tracking-widest text-neutral-400">Extra Charge (Flat Amount)</Label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <Input defaultValue="100" className="h-12 pl-10 rounded-xl border-neutral-200" />
              </div>
            </div>
            <Button className="w-full h-12 bg-neutral-900 text-white font-bold rounded-xl mt-4">Enable Peak Pricing</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

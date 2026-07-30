import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { Save, Shield, Bell, Globe, CreditCard } from 'lucide-react';

export const Settings = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
        <p className="text-sm text-neutral-500">Configure global platform behavior and rules.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-4">
          <button className="w-full text-left px-4 py-3 bg-white rounded-xl border border-neutral-200 font-bold text-sm shadow-sm">General</button>
          <button className="w-full text-left px-4 py-3 hover:bg-neutral-100 rounded-xl font-bold text-sm text-neutral-500">Security</button>
          <button className="w-full text-left px-4 py-3 hover:bg-neutral-100 rounded-xl font-bold text-sm text-neutral-500">Notifications</button>
          <button className="w-full text-left px-4 py-3 hover:bg-neutral-100 rounded-xl font-bold text-sm text-neutral-500">Payments</button>
        </div>

        <div className="md:col-span-2 space-y-8">
          <Card className="border-none shadow-sm rounded-[32px] overflow-hidden">
            <CardHeader className="bg-neutral-50/50 p-8">
              <div className="flex items-center gap-3 mb-2">
                <Globe className="w-5 h-5 text-neutral-400" />
                <CardTitle className="text-xl font-bold">Platform Configuration</CardTitle>
              </div>
              <CardDescription>Basic details about your court booking business.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid gap-2">
                <Label className="text-xs font-black uppercase tracking-widest text-neutral-400">Business Name</Label>
                <Input defaultValue="Dayo's Kitchen Pick" className="h-12 rounded-xl border-neutral-200" />
              </div>
              <div className="grid gap-2">
                <Label className="text-xs font-black uppercase tracking-widest text-neutral-400">Support Email</Label>
                <Input defaultValue="support@dayos.com" className="h-12 rounded-xl border-neutral-200" />
              </div>
              <Separator className="my-4" />
              <div className="space-y-4">
                <h4 className="text-sm font-bold">Reservation Rules</h4>
                <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-2xl border border-neutral-100">
                  <Checkbox id="auto-cancel" defaultChecked />
                  <div className="grid gap-1">
                    <Label htmlFor="auto-cancel" className="font-bold leading-none">Auto-cancel expired payments</Label>
                    <p className="text-xs text-neutral-500">Cancel reservations if proof isn't uploaded within 15 minutes.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-2xl border border-neutral-100">
                  <Checkbox id="members-only" />
                  <div className="grid gap-1">
                    <Label htmlFor="members-only" className="font-bold leading-none">Members-only booking (Peak Hours)</Label>
                    <p className="text-xs text-neutral-500">Restrict peak hour bookings to active membership holders.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-[32px] overflow-hidden">
            <CardHeader className="bg-neutral-50/50 p-8">
              <div className="flex items-center gap-3 mb-2">
                <CreditCard className="w-5 h-5 text-neutral-400" />
                <CardTitle className="text-xl font-bold">Payment Settings</CardTitle>
              </div>
              <CardDescription>Manage GCash numbers and verification policies.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid gap-2">
                <Label className="text-xs font-black uppercase tracking-widest text-neutral-400">GCash Registered Number</Label>
                <Input defaultValue="0917-XXX-XXXX" className="h-12 rounded-xl border-neutral-200" />
              </div>
              <div className="grid gap-2">
                <Label className="text-xs font-black uppercase tracking-widest text-neutral-400">GCash Account Name</Label>
                <Input defaultValue="JUAN DELA CRUZ" className="h-12 rounded-xl border-neutral-200" />
              </div>
              <Button className="w-full h-14 bg-neutral-900 text-white font-bold rounded-2xl">
                <Save className="w-5 h-5 mr-2" />
                Save All Changes
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

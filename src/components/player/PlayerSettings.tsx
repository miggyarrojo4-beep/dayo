import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Bell, Shield, Smartphone, Globe, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

export const PlayerSettings = () => {
  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Account Settings</h2>
        <p className="text-sm text-neutral-500">Configure how you interact with the platform.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="md:col-span-1 space-y-4">
          <button className="w-full text-left px-6 py-4 bg-white rounded-2xl border border-neutral-200 font-bold text-sm shadow-sm flex items-center gap-3">
             <Bell className="w-4 h-4 text-neutral-400" /> Notifications
          </button>
          <button className="w-full text-left px-6 py-4 hover:bg-neutral-100 rounded-2xl font-bold text-sm text-neutral-500 flex items-center gap-3">
             <Shield className="w-4 h-4 text-neutral-400" /> Security
          </button>
          <button className="w-full text-left px-6 py-4 hover:bg-neutral-100 rounded-2xl font-bold text-sm text-neutral-500 flex items-center gap-3">
             <Lock className="w-4 h-4 text-neutral-400" /> Privacy
          </button>
        </div>

        <div className="md:col-span-2 space-y-8">
          <Card className="border-none shadow-sm rounded-[40px] overflow-hidden bg-white">
            <CardHeader className="p-8 bg-neutral-50/50">
              <CardTitle className="text-lg font-bold">Push Notifications</CardTitle>
              <CardDescription>Receive real-time alerts on your device.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-bold">Booking Confirmations</Label>
                  <p className="text-xs text-neutral-500">Get notified when your booking is accepted.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-neutral-50" />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-bold">Payment Reminders</Label>
                  <p className="text-xs text-neutral-500">Receive alerts 15 minutes before payment expiration.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-neutral-50" />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-bold">Marketing Offers</Label>
                  <p className="text-xs text-neutral-500">Get notified about discounts and promo codes.</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-[40px] overflow-hidden bg-white">
            <CardHeader className="p-8 bg-neutral-50/50">
              <CardTitle className="text-lg font-bold">Security</CardTitle>
              <CardDescription>Keep your account safe.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
               <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-2xl border border-neutral-100">
                <div className="flex items-center gap-4">
                  <Smartphone className="w-6 h-6 text-neutral-400" />
                  <div>
                    <p className="text-sm font-bold">Two-Factor Authentication</p>
                    <p className="text-xs text-neutral-500">Highly recommended for admin roles.</p>
                  </div>
                </div>
                <Button variant="outline" className="rounded-xl font-bold h-10 px-6">Enable</Button>
              </div>
              <Button className="w-full bg-neutral-900 text-white font-bold rounded-2xl h-14">
                Update Password
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

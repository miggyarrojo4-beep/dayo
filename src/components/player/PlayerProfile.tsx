import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/context/AuthContext';
import { Camera, Save, Shield, Bell, Smartphone } from 'lucide-react';

import { Badge } from '@/components/ui/badge';

export const PlayerProfile = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Profile Settings</h2>
        <p className="text-sm text-neutral-500">Manage your personal information and account security.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-sm rounded-[40px] overflow-hidden bg-white">
            <CardContent className="p-10 flex flex-col items-center">
              <div className="relative group">
                <Avatar className="w-32 h-32 border-4 border-white shadow-xl">
                  <AvatarImage src={user?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`} />
                  <AvatarFallback>{user?.name?.[0]}</AvatarFallback>
                </Avatar>
                <button className="absolute bottom-0 right-0 w-10 h-10 bg-neutral-900 text-white rounded-full flex items-center justify-center border-4 border-white shadow-lg hover:scale-110 transition-transform">
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <h3 className="mt-6 text-xl font-bold text-neutral-900">{user?.name}</h3>
              <p className="text-sm text-neutral-400 font-medium">{user?.email}</p>
              <div className="mt-6 flex gap-2">
                <Badge variant="secondary" className="bg-neutral-100 text-neutral-900 font-black text-[10px] uppercase tracking-widest px-3 py-1">Member Since 2026</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <Card className="border-none shadow-sm rounded-[40px] overflow-hidden bg-white">
            <CardHeader className="p-8 bg-neutral-50/50">
              <CardTitle className="text-lg font-bold">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-black uppercase tracking-widest text-neutral-400">Full Name</Label>
                  <Input defaultValue={user?.name} className="h-12 rounded-xl border-neutral-200" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-black uppercase tracking-widest text-neutral-400">Phone Number</Label>
                  <Input defaultValue="0917-XXX-XXXX" className="h-12 rounded-xl border-neutral-200" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-neutral-400">Email Address</Label>
                <Input defaultValue={user?.email} disabled className="h-12 rounded-xl border-neutral-200 bg-neutral-50" />
              </div>
              <Button className="bg-neutral-900 text-white font-bold rounded-2xl h-14 px-10">
                <Save className="w-5 h-5 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-[40px] overflow-hidden bg-white">
            <CardHeader className="p-8 bg-neutral-50/50">
              <CardTitle className="text-lg font-bold text-red-600">Danger Zone</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
               <p className="text-sm text-neutral-500 font-medium mb-6">Once you delete your account, there is no going back. Please be certain.</p>
               <Button variant="outline" className="border-red-100 text-red-600 hover:bg-red-50 hover:text-red-700 font-bold rounded-2xl h-14 px-10">
                 Delete My Account
               </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

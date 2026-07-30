import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Bell, Plus, Trash2, Mail, Phone, Smartphone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const NotificationManagement = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Notifications</h2>
          <p className="text-sm text-neutral-500">Configure automated alerts and system messages.</p>
        </div>
        <Button className="bg-neutral-900 text-white font-bold rounded-xl h-12 px-6">
          <Plus className="w-4 h-4 mr-2" />
          Create Alert
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm rounded-[32px] bg-white overflow-hidden">
          <CardContent className="p-8 space-y-6">
             <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center">
                <Mail className="w-6 h-6 text-neutral-600" />
              </div>
              <h3 className="font-bold text-lg">Email Templates</h3>
            </div>
            <div className="space-y-4">
              {['Booking Confirmation', 'Payment Received', 'Reservation Reminders'].map((tpl) => (
                <div key={tpl} className="flex justify-between items-center p-4 bg-neutral-50 rounded-2xl">
                  <span className="text-sm font-bold text-neutral-700">{tpl}</span>
                  <Button variant="ghost" className="h-8 rounded-lg text-xs font-bold">Edit Template</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm rounded-[32px] bg-white overflow-hidden">
          <CardContent className="p-8 space-y-6">
             <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-neutral-600" />
              </div>
              <h3 className="font-bold text-lg">Push Notifications</h3>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-neutral-900 text-white rounded-2xl">
                <p className="text-xs font-black uppercase tracking-widest text-neutral-400 mb-1">Last Broadcast</p>
                <p className="text-sm font-bold">"Court 2 lighting has been fixed! Book now for tonight's session."</p>
                <p className="text-[10px] text-neutral-400 mt-4">Sent to 4,203 users • 10:30 AM Today</p>
              </div>
              <Button className="w-full h-12 border-2 border-neutral-900 text-neutral-900 font-bold rounded-xl hover:bg-neutral-50">
                New Push Campaign
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

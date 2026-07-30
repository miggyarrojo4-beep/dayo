import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Megaphone, Plus, Trash2, Edit, Eye } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const AnnouncementManagement = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Announcements</h2>
          <p className="text-sm text-neutral-500">Broad-cast updates to all facility users.</p>
        </div>
        <Button className="bg-neutral-900 text-white font-bold rounded-xl h-12 px-6">
          <Plus className="w-4 h-4 mr-2" />
          New Announcement
        </Button>
      </div>

      <div className="space-y-4">
        {[1, 2].map((i) => (
          <Card key={i} className="border-none shadow-sm rounded-[32px] bg-white overflow-hidden group">
            <CardContent className="p-8 flex items-center gap-8">
              <div className="w-16 h-16 rounded-[24px] bg-neutral-900 flex items-center justify-center shrink-0">
                <Megaphone className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-bold">Maintenance Schedule: Aug 20</h3>
                  <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[10px] uppercase tracking-widest px-2.5">Live</Badge>
                </div>
                <p className="text-neutral-500 font-medium line-clamp-1">We will be conducting routine maintenance on Court 1 and 2 from 8 AM to 12 PM.</p>
                <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest pt-2">Published on Aug 15, 2026 • 1,240 Views</p>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" className="rounded-xl font-bold text-sm h-12 px-4">
                  <Edit className="w-4 h-4 mr-2" /> Edit
                </Button>
                <Button variant="ghost" className="rounded-xl font-bold text-sm h-12 px-4 text-red-600 hover:bg-red-50">
                   <Trash2 className="w-4 h-4 mr-2" /> Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

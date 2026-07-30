import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Wrench, Plus, Calendar, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const MaintenanceManagement = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Maintenance</h2>
          <p className="text-sm text-neutral-500">Schedule facility downtime and repairs.</p>
        </div>
        <Button className="bg-neutral-900 text-white font-bold rounded-xl h-12 px-6">
          <Plus className="w-4 h-4 mr-2" />
          Schedule Maintenance
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-none shadow-sm rounded-[32px] bg-white overflow-hidden">
          <CardContent className="p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center">
                <Wrench className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Court 1 Floor Repair</h3>
                <p className="text-xs text-neutral-400 font-black uppercase tracking-widest">Ongoing</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-2xl">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <Calendar className="w-4 h-4 text-neutral-400" />
                  Aug 28 - Aug 30
                </div>
                <Badge className="bg-amber-100 text-amber-700 border-none font-black text-[10px]">In Progress</Badge>
              </div>
              <p className="text-sm text-neutral-500 font-medium">Standard floor resurfacing and line repainting.</p>
            </div>
            <div className="flex gap-2 mt-8">
               <Button className="flex-1 rounded-xl h-12 font-bold bg-neutral-900 text-white">Update Status</Button>
               <Button variant="outline" className="rounded-xl h-12 font-bold">Cancel</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-dashed border-2 border-neutral-200 shadow-none rounded-[32px] flex items-center justify-center py-20">
          <div className="text-center">
            <AlertCircle className="w-8 h-8 text-neutral-300 mx-auto mb-4" />
            <p className="text-sm text-neutral-400 font-bold">No other maintenance scheduled.</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

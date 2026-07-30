import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Trash2, MessageSquare, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const ReviewManagement = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Reviews</h2>
          <p className="text-sm text-neutral-500">Manage user feedback and facility ratings.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white group">
            <CardContent className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center font-bold text-neutral-900">JD</div>
                  <div>
                    <p className="font-bold text-neutral-900">John Doe</p>
                    <p className="text-xs text-neutral-400 font-medium">Verified Customer</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
              <p className="text-neutral-600 font-medium leading-relaxed mb-6">
                "The courts are amazing! Very well-maintained and the lighting is perfect for night games. The staff is also very helpful."
              </p>
              <div className="flex justify-between items-center pt-6 border-t border-neutral-50">
                <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[10px] uppercase tracking-widest px-2.5 py-1">
                  <ShieldCheck className="w-3 h-3 mr-1" /> Verified Booking
                </Badge>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl">
                    <MessageSquare className="w-4 h-4 text-neutral-400" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-red-50 hover:text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

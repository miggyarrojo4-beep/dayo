import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, MessageSquare, ShieldCheck, Clock, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api';

export const PlayerReviews = () => {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
      const data = await api.reviews.listMy();
      setReviews(data.reviews);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-neutral-400" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">My Reviews</h2>
        <p className="text-sm text-neutral-500">Your feedback helps others and helps us improve.</p>
      </div>

      {reviews.length === 0 ? (
        <Card className="border-dashed border-2 border-neutral-200 bg-transparent rounded-[40px] p-20 text-center">
          <MessageSquare className="w-12 h-12 text-neutral-200 mx-auto mb-4" />
          <p className="text-neutral-400 font-bold">You haven't written any reviews yet.</p>
          <p className="text-sm text-neutral-400">Complete a booking to share your experience.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review) => (
            <Card key={review.id} className="border-none shadow-sm rounded-[40px] overflow-hidden bg-white">
              <CardContent className="p-10">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h4 className="font-bold text-lg">{review.courtId}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="w-3.5 h-3.5 text-neutral-400" />
                      <span className="text-xs text-neutral-400 font-medium tracking-tight">
                        {review.createdAt ? new Date(review.createdAt._seconds * 1000).toLocaleDateString() : 'Just now'}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} className={cn("w-4 h-4", s <= review.rating ? "fill-amber-400 text-amber-400" : "text-neutral-200")} />
                    ))}
                  </div>
                </div>
                
                <p className="text-neutral-600 font-medium leading-relaxed italic border-l-4 border-neutral-100 pl-6 mb-8">
                  "{review.comment}"
                </p>

                <div className="flex justify-between items-center pt-8 border-t border-neutral-50">
                  <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[10px] uppercase tracking-widest px-3 py-1">
                    <ShieldCheck className="w-3.5 h-3.5 mr-1.5" /> Verified Booking
                  </Badge>
                  <div className="flex gap-2">
                    <Button variant="ghost" className="h-10 rounded-xl font-bold text-xs text-neutral-400 hover:text-neutral-900">
                      Edit Review
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

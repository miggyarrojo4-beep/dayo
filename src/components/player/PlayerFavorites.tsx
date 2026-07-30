import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, MapPin, Star, Calendar, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';

export const PlayerFavorites = () => {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const data = await api.favorites.list();
      setFavorites(data.favorites);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (courtId: string) => {
    try {
      await api.favorites.remove(courtId);
      setFavorites(prev => prev.filter(f => f.courtId !== courtId));
    } catch (err) {
      console.error(err);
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
    <div className="space-y-10">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Favorite Courts</h2>
        <p className="text-sm text-neutral-500">Quickly book your most played facilities.</p>
      </div>

      {favorites.length === 0 ? (
        <Card className="border-dashed border-2 border-neutral-200 bg-transparent rounded-[40px] p-20 text-center">
          <p className="text-neutral-400 font-bold">You haven't favorited any courts yet.</p>
          <Button className="mt-4 bg-neutral-900 text-white rounded-xl">Explore Courts</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((fav) => (
            <div key={fav.id} className="bg-white rounded-[40px] border border-neutral-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group">
              <div className="aspect-[4/3] bg-neutral-100 relative overflow-hidden">
                <img 
                  src={`https://images.unsplash.com/photo-1544105072-82362c648766?q=80&w=2070&auto=format&fit=crop`} 
                  alt="Court" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute top-6 right-6">
                  <Button 
                    size="icon" 
                    onClick={() => removeFavorite(fav.courtId)}
                    className="w-12 h-12 bg-white/90 backdrop-blur rounded-full text-red-500 hover:bg-white hover:scale-110 transition-all shadow-lg"
                  >
                    <Heart className="w-6 h-6 fill-current" />
                  </Button>
                </div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold tracking-tight">{fav.courtId}</h3>
                  <div className="flex items-center gap-1 font-bold text-sm">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    4.9
                  </div>
                </div>
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-2 text-sm text-neutral-500 font-medium">
                    <MapPin className="w-4 h-4 text-neutral-400" />
                    Main Complex, QC
                  </div>
                </div>
                <Button className="w-full bg-neutral-900 text-white rounded-[20px] h-14 font-bold flex items-center justify-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Book Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

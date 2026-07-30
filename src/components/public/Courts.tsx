import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, SlidersHorizontal, MapPin, Star, Zap, Activity, Filter, ChevronRight, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export const Courts = ({ setView, onSelectCourt }: { setView: (v: string) => void, onSelectCourt: (c: any) => void }) => {
  const [courts, setCourts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadCourts();
  }, []);

  const loadCourts = async () => {
    try {
      const data = await api.courts.list();
      setCourts(data.courts || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredCourts = courts.filter(court => {
    const q = searchQuery.toLowerCase();
    return court.name.toLowerCase().includes(q) || (court.type && court.type.toLowerCase().includes(q));
  });

  return (
    <div className="pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
          <div className="space-y-4">
            <Badge className="bg-neutral-100 text-neutral-500 font-black text-[10px] uppercase tracking-widest border-none">Pickleball Venue</Badge>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85]">
              PICKLEBALL <br />
              <span className="text-neutral-400">COURTS</span>
            </h1>
          </div>
          
          <div className="w-full max-w-xl">
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-neutral-400 group-focus-within:text-neutral-900 transition-colors" />
              <Input 
                placeholder="Search pickleball courts or details..." 
                className="h-20 pl-16 pr-8 rounded-[28px] border-neutral-100 bg-neutral-50 text-lg font-bold placeholder:text-neutral-400 focus:ring-0 focus:border-neutral-900 transition-all shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="h-[40vh] flex items-center justify-center">
            <Loader2 className="w-12 h-12 animate-spin text-neutral-200" />
          </div>
        ) : filteredCourts.length === 0 ? (
          <div className="py-32 text-center bg-neutral-50 rounded-[64px] border border-neutral-100">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
              <Zap className="w-10 h-10 text-neutral-200" />
            </div>
            <h3 className="text-3xl font-black tracking-tight mb-4">No arenas found</h3>
            <p className="text-neutral-500 font-medium text-lg">Try adjusting your filters or search keywords.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourts.map((court, i) => (
              <motion.div
                key={court.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-[48px] border border-neutral-100 overflow-hidden shadow-sm hover:shadow-3xl hover:scale-[1.02] transition-all duration-700 cursor-pointer"
                onClick={() => {
                  onSelectCourt(court);
                  setView('court-details');
                }}
              >
                <div className="aspect-[16/11] bg-neutral-100 relative overflow-hidden">
                  <img 
                    src={court.image || "https://images.unsplash.com/photo-1544105072-82362c648766?q=80&w=2070&auto=format&fit=crop"} 
                    alt={court.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute top-6 left-6 flex gap-2">
                    <Badge className="bg-white/90 backdrop-blur-md text-neutral-900 border-none font-black text-[10px] uppercase tracking-widest px-4 py-2 rounded-xl">
                      {court.type}
                    </Badge>
                  </div>
                </div>
                <div className="p-10">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-3xl font-black tracking-tighter leading-none">{court.name}</h3>
                    <div className="flex items-center gap-1.5 font-bold text-sm bg-amber-50 text-amber-700 px-3 py-1.5 rounded-xl">
                      <Star className="w-4 h-4 fill-current" />
                      4.9
                    </div>
                  </div>

                  <div className="space-y-4 mb-10">
                    <div className="flex items-center gap-3 text-neutral-500 font-medium">
                      <MapPin className="w-5 h-5 text-neutral-400" />
                      {court.location || 'Brgy. Mulay, Calauag, Quezon'}
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2 text-sm font-bold text-neutral-900">
                        <Activity className="w-4 h-4 text-emerald-500" />
                        Professional Grade
                      </div>
                      <div className="flex items-center gap-2 text-sm font-bold text-neutral-900">
                        <Zap className="w-4 h-4 text-blue-500" />
                        Indoor
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-8 border-t border-neutral-50">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 mb-1">Starting from</span>
                      <p className="text-3xl font-black text-neutral-900 tracking-tight">₱{court.basePrice || 450}</p>
                    </div>
                    <Button className="h-16 px-10 bg-neutral-900 text-white rounded-3xl font-black group-hover:scale-110 transition-transform">
                      Reserve
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

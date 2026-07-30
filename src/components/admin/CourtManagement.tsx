import React, { useState, useEffect } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, MapPin, DollarSign, Clock } from 'lucide-react';
import { api } from '@/lib/api';
import { Court } from '@/types';

export const CourtManagement = () => {
  const [courts, setCourts] = useState<Court[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourts();
  }, []);

  const loadCourts = async () => {
    setLoading(true);
    try {
      const data = await api.courts.list();
      setCourts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Courts</h2>
          <p className="text-sm text-neutral-500">Manage facility information and pricing.</p>
        </div>
        <Button className="bg-neutral-900 text-white font-bold rounded-xl h-12 px-6">
          <Plus className="w-4 h-4 mr-2" />
          Add Facility
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array(3).fill(0).map((_, i) => (
            <div key={i} className="h-[400px] bg-white rounded-[32px] animate-pulse" />
          ))
        ) : courts.map((court) => (
          <div key={court.id} className="bg-white rounded-[32px] border border-neutral-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="aspect-video bg-neutral-100 relative overflow-hidden">
              <img src={court.imageUrl} alt={court.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
              <div className="absolute top-4 left-4">
                <Badge className="bg-white/90 backdrop-blur text-neutral-900 border-none font-black text-[10px] tracking-widest uppercase">
                  {court.type}
                </Badge>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold">{court.name}</h3>
                <span className="text-sm font-black text-emerald-600">₱{court.hourlyRate}/hr</span>
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-xs text-neutral-500 font-medium">
                  <MapPin className="w-3.5 h-3.5" />
                  Indoor / Premium Flooring
                </div>
                <div className="flex items-center gap-2 text-xs text-neutral-500 font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  06:00 AM - 11:00 PM
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 rounded-xl h-10 font-bold text-xs">
                  <Edit className="w-3.5 h-3.5 mr-2" />
                  Edit
                </Button>
                <Button variant="outline" className="flex-1 rounded-xl h-10 font-bold text-xs text-red-600 hover:bg-red-50 hover:text-red-600 border-neutral-100">
                  <Trash2 className="w-3.5 h-3.5 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

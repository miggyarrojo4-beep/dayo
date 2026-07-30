import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronRight, Play, Star, MapPin, Calendar, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { appConfig } from '@/config/appConfig';

export const Home = ({ setView }: { setView: (v: string) => void }) => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-neutral-900">
        <div className="absolute inset-0 z-0">
          <img 
            src={appConfig.brand.venueImage} 
            className="w-full h-full object-cover opacity-40 scale-105"
            alt={`${appConfig.brand.name} venue`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/60 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-8 w-full relative z-10 pt-12">
          <div className="max-w-4xl space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4"
            >
              <Badge className="bg-white/10 backdrop-blur-md border border-white/20 text-white font-black text-xs uppercase tracking-[0.2em] px-4 py-2 rounded-full">
                {appConfig.brand.tagline}
              </Badge>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-[0.85] tracking-tighter">
                {appConfig.brand.headlineLine1} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">{appConfig.brand.headlineLine2}</span>
              </h1>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-neutral-300 font-medium max-w-2xl leading-relaxed"
            >
              {appConfig.brand.description}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 pt-6"
            >
              <Button 
                onClick={() => setView('courts')}
                className="h-20 px-12 bg-white text-neutral-900 rounded-[28px] font-black text-xl hover:scale-105 transition-all shadow-2xl shadow-white/10"
              >
                Book a Court
                <ChevronRight className="ml-2 w-6 h-6" />
              </Button>
              <Button 
                variant="outline"
                className="h-20 px-12 border-white/20 bg-white/5 text-white rounded-[28px] font-black text-xl hover:bg-white/10 backdrop-blur-sm"
              >
                <Play className="mr-2 w-6 h-6 fill-current" />
                See Venue
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-12 right-12 hidden lg:flex gap-12 text-white">
          {appConfig.stats.map((stat, index) => (
            <React.Fragment key={stat.label}>
              {index > 0 && <div className="w-px h-12 bg-white/10" />}
              <div className="space-y-1">
                <p className="text-4xl font-black tracking-tight">{stat.value}</p>
                <p className="text-xs font-black uppercase tracking-widest text-neutral-500">{stat.label}</p>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
            <div className="space-y-4">
              <Badge className="bg-neutral-100 text-neutral-500 font-black text-[10px] uppercase tracking-widest border-none">Our Experience</Badge>
              <h2 className="text-5xl md:text-6xl font-black tracking-tighter leading-[0.9]">BUILT FOR <br />PERFORMANCE</h2>
            </div>
            <p className="max-w-md text-neutral-500 font-medium text-lg leading-relaxed">
              Every detail of our facility is engineered to provide the best playing conditions for athletes of all levels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { 
                icon: Zap, 
                title: "USAPA Standard", 
                desc: "Official USA Pickleball specification courts with high-grip cushioned acrylic surfacing.",
                color: "text-amber-500",
                bg: "bg-amber-50"
              },
              { 
                icon: ShieldCheck, 
                title: "HD Lighting", 
                desc: "Professional-grade LED lighting system with zero flicker for high-speed play.",
                color: "text-emerald-500",
                bg: "bg-emerald-50"
              },
              { 
                icon: Star, 
                title: "Premium Lounge", 
                desc: "Luxury locker rooms, showers, and a viewing deck for all spectators.",
                color: "text-blue-500",
                bg: "bg-blue-50"
              }
            ].map((feature, i) => (
              <div key={i} className="group p-10 rounded-[48px] bg-neutral-50 hover:bg-neutral-900 hover:scale-[1.02] transition-all duration-500 hover:shadow-3xl">
                <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center mb-10 transition-colors group-hover:bg-white/10", feature.bg)}>
                  <feature.icon className={cn("w-10 h-10 transition-colors group-hover:text-white", feature.color)} />
                </div>
                <h3 className="text-3xl font-black tracking-tight mb-6 group-hover:text-white transition-colors">{feature.title}</h3>
                <p className="text-neutral-500 group-hover:text-neutral-400 font-medium leading-relaxed text-lg transition-colors">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="bg-neutral-900 rounded-[64px] p-12 md:p-24 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-400/20 rounded-full translate-x-1/4 -translate-y-1/4 blur-[120px] group-hover:scale-110 transition-transform duration-1000" />
            
            <div className="relative z-10 text-center max-w-3xl mx-auto space-y-10">
              <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-[0.9]">
                READY TO JOIN THE <br />ELITE?
              </h2>
              <p className="text-neutral-400 font-medium text-xl leading-relaxed">
                Join thousands of athletes who play at Dayo's every week. Get exclusive discounts and priority booking with our Elite Membership.
              </p>
              <div className="pt-6">
                <Button className="h-20 px-16 bg-white text-neutral-900 rounded-[28px] font-black text-xl hover:scale-110 transition-all">
                  Join Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};




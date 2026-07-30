import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { appConfig } from '@/config/appConfig';

export const Footer = ({ setView }: { setView: (v: string) => void }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white pt-24 pb-12 overflow-hidden relative">
      {/* Decorative Background Text */}
      <div className="absolute top-0 right-0 translate-x-1/4 -translate-y-1/4 text-[20vw] font-black text-white/5 pointer-events-none select-none tracking-tighter">
        {appConfig.brand.shortName.toUpperCase()}
      </div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24 mb-24">
          <div className="space-y-8">
            <h2 className="text-3xl font-black tracking-tighter">{appConfig.brand.name}</h2>
            <p className="text-neutral-400 font-medium leading-relaxed">
              {appConfig.brand.description}
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <button key={i} className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-neutral-900 transition-all">
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-neutral-500">Quick Links</h4>
            <div className="flex flex-col gap-4">
              {['Courts', 'Pricing', 'About', 'Contact', 'FAQ', 'Showcase'].map((link) => (
                <button 
                  key={link} 
                  onClick={() => setView(link.toLowerCase())}
                  className="text-neutral-400 hover:text-white font-bold transition-colors text-left flex items-center group"
                >
                  <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all mr-1" />
                  {link}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-neutral-500">Legal</h4>
            <div className="flex flex-col gap-4">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Refund Policy'].map((link) => (
                <button 
                  key={link} 
                  onClick={() => setView(link.toLowerCase().replace(/ /g, '-'))}
                  className="text-neutral-400 hover:text-white font-bold transition-colors text-left"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-neutral-500">Contact Us</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-neutral-500 mt-1" />
                <p className="text-neutral-400 font-medium leading-tight">
                  {appConfig.venue.location}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-neutral-500" />
                <p className="text-neutral-400 font-bold">{appConfig.venue.phone || "Set venue phone"}</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-neutral-500" />
                <p className="text-neutral-400 font-bold">{appConfig.venue.email || "Set venue email"}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 text-neutral-500 text-sm font-bold">
          <p>(c) {currentYear} {appConfig.brand.name}. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <button onClick={() => setView('admin')} className="hover:text-neutral-300 transition-colors text-xs font-semibold">
              Staff Portal
            </button>
            <span>Powered by Gemini</span>
          </div>
        </div>
      </div>
    </footer>
  );
};



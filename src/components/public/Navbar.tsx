import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, User, LogIn, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { appConfig } from '@/config/appConfig';

export const Navbar = ({ setView }: { setView: (v: string) => void }) => {
  const { user } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Courts', id: 'courts' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
      isScrolled ? "bg-white/80 backdrop-blur-xl border-b border-neutral-100 py-4" : "bg-transparent py-8"
    )}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <button onClick={() => setView('home')} className="text-2xl font-black tracking-tighter hover:scale-105 transition-transform">
            {appConfig.brand.shortName}
          </button>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => setView(link.id)}
                className="text-sm font-bold text-neutral-500 hover:text-neutral-900 transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              {(user.role === 'admin' || user.role === 'staff') && (
                <Button 
                  onClick={() => setView('admin')}
                  className="bg-amber-500 hover:bg-amber-600 text-neutral-900 font-black rounded-full px-4 h-10 text-xs flex items-center gap-2 shadow-sm transition-all"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Admin Panel
                </Button>
              )}
              <Button 
                onClick={() => setView('dashboard')}
                className="bg-neutral-900 text-white rounded-full px-5 py-2.5 font-bold flex items-center gap-3 group shadow-md hover:shadow-lg transition-all"
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.name} className="w-6 h-6 rounded-full object-cover border border-white/20" />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-neutral-700 flex items-center justify-center text-xs font-black">
                    {user.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                )}
                <span className="max-w-[120px] truncate">{user.name || 'My Account'}</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                onClick={() => setView('login')}
                className="font-bold text-neutral-600 hover:text-neutral-900"
              >
                Login
              </Button>
              <Button 
                onClick={() => setView('register')}
                className="bg-neutral-900 text-white rounded-full px-8 font-bold"
              >
                Join Now
              </Button>
            </div>
          )}

          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden" 
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm z-[101]"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed inset-y-0 right-0 w-full max-w-sm bg-white z-[102] p-8 shadow-2xl flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="text-2xl font-black tracking-tighter">{appConfig.brand.shortName}</span>
                <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-6 h-6" />
                </Button>
              </div>

              <div className="flex-1 space-y-4">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => { setView(link.id); setIsMobileMenuOpen(false); }}
                    className="w-full text-left text-3xl font-black tracking-tight text-neutral-400 hover:text-neutral-900 transition-colors py-4"
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              <div className="pt-8 border-t border-neutral-100">
                <Button 
                  onClick={() => { setView('register'); setIsMobileMenuOpen(false); }}
                  className="w-full h-16 rounded-2xl bg-neutral-900 text-white font-bold text-lg"
                >
                  Join the Club
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};


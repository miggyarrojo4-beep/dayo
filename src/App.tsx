
import React, { useState, useEffect } from 'react';
import { Calendar, User as UserIcon, LogOut, ChevronRight, MapPin, Star, History, Bell, Heart, LayoutDashboard, Settings, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from "./components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { api } from './lib/api';
import { Court, Reservation } from './types';
import { BookingModal } from './components/BookingModal';
import { AdminMainView } from './components/admin/AdminMainView';
import { AdminAuthGuard } from './components/admin/AdminAuthGuard';
import { PlayerMainView } from './components/player/PlayerMainView';

import { PublicLayout } from './components/public/PublicLayout';
import { Home } from './components/public/Home';
import { Courts } from './components/public/Courts';
import { CourtDetails } from './components/public/CourtDetails';
import { Pricing, About, Contact, FAQ, Legal } from './components/public/StaticPages';
import { BookingPage } from './components/public/BookingPage';
import { Login } from './components/public/Login';
import { Register } from './components/public/Register';
import { ComponentShowcase } from './components/public/ComponentShowcase';

type ViewType = 
  | 'home' | 'courts' | 'court-details' | 'booking' 
  | 'pricing' | 'about' | 'contact' | 'faq' 
  | 'privacy-policy' | 'terms-of-service' 
  | 'dashboard' | 'admin' | 'login' | 'register' | 'showcase';

function AppContent() {
  const { user, loading, logout } = useAuth();
  const [view, setView] = useState<ViewType>('home');
  const [selectedCourt, setSelectedCourt] = useState<any>(null);

  useEffect(() => {
    if (window.location.hash === '#admin' || window.location.search.includes('admin=true')) {
      setView('admin');
    }
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-12 h-12 rounded-full border-4 border-neutral-900 border-t-transparent"
        />
      </div>
    );
  }

  // --- Protected Dashboard Routing ---
  if (view === 'dashboard' && user) {
    return <PlayerMainView />;
  }

  if (view === 'admin') {
    return (
      <AdminAuthGuard onBackToApp={() => setView('home')}>
        <AdminMainView />
      </AdminAuthGuard>
    );
  }

  // --- Auth Wall for Booking ---
  if (view === 'booking' && !user) {
    return <Login setView={setView} />;
  }

  // --- Public Routing ---
  const renderPublicView = () => {
    switch (view) {
      case 'home': return <Home setView={setView} />;
      case 'courts': return <Courts setView={setView} onSelectCourt={setSelectedCourt} />;
      case 'court-details': return <CourtDetails court={selectedCourt} setView={setView} onBook={(c) => { setSelectedCourt(c); setView('booking'); }} />;
      case 'booking': return <BookingPage court={selectedCourt} setView={setView} />;
      case 'pricing': return <Pricing />;
      case 'about': return <About />;
      case 'contact': return <Contact />;
      case 'faq': return <FAQ />;
      case 'privacy-policy': return <Legal title="Privacy Policy" />;
      case 'terms-of-service': return <Legal title="Terms of Service" />;
      case 'login': return <Login setView={setView} />;
      case 'register': return <Register setView={setView} />;
      case 'showcase': return <ComponentShowcase />;
      default: return <Home setView={setView} />;
    }
  };

  // If in dashboard/admin but somehow got here, or simple redirect
  if (view === 'dashboard' && !user) setView('login');

  return (
    <PublicLayout setView={setView}>
      {renderPublicView()}
    </PublicLayout>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="dayo-ui-theme">
      <AuthProvider>
        <AppContent />
        <Toaster position="top-right" expand={false} richColors closeButton />
      </AuthProvider>
    </ThemeProvider>
  );
}

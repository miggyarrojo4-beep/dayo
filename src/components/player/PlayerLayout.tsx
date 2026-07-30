import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  User as UserIcon, 
  Calendar, 
  CreditCard, 
  Heart, 
  MessageSquare, 
  Bell, 
  Settings, 
  LogOut,
  Menu,
  X,
  ChevronRight,
  FileText,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick: () => void;
  badge?: number;
  key?: string;
}

const SidebarItem = ({ icon: Icon, label, active, onClick, badge }: SidebarItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-200 group",
      active 
        ? "bg-neutral-900 text-white shadow-xl shadow-neutral-200" 
        : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
    )}
  >
    <div className="flex items-center gap-3">
      <Icon className={cn("w-5 h-5", active ? "text-white" : "group-hover:scale-110 transition-transform")} />
      <span className="text-sm font-bold tracking-tight">{label}</span>
    </div>
    {badge ? (
      <span className={cn(
        "px-2 py-0.5 rounded-full text-[10px] font-black",
        active ? "bg-white text-neutral-900" : "bg-neutral-900 text-white"
      )}>
        {badge}
      </span>
    ) : (
      <ChevronRight className={cn("w-4 h-4 opacity-0 group-hover:opacity-100 transition-all", active && "opacity-100")} />
    )}
  </button>
);

export const PlayerLayout = ({ children, activeTab, setActiveTab }: any) => {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'reservations', label: 'My Bookings', icon: Calendar },
    { id: 'favorites', label: 'Favorite Courts', icon: Heart },
    { id: 'payments', label: 'Payments & Invoices', icon: CreditCard },
    { id: 'reviews', label: 'My Reviews', icon: MessageSquare },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'profile', label: 'Profile', icon: UserIcon },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-80 bg-white border-r border-neutral-200">
        <div className="p-10">
          <h1 className="text-2xl font-black tracking-tighter">DAYO'S</h1>
          <p className="text-[10px] uppercase font-black text-neutral-400 tracking-[0.2em] mt-1">Player Dashboard</p>
        </div>

        <ScrollArea className="flex-1 px-6">
          <div className="space-y-1.5 pb-8">
            {menuItems.map((item) => (
              <SidebarItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                active={activeTab === item.id}
                onClick={() => setActiveTab(item.id)}
              />
            ))}
          </div>
        </ScrollArea>

        <div className="p-6">
          <div className="bg-neutral-900 rounded-3xl p-6 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:scale-110 transition-transform" />
            <div className="relative z-10">
              <p className="text-xs font-black text-neutral-400 uppercase tracking-widest mb-4">Elite Membership</p>
              <h4 className="font-bold text-lg leading-tight mb-2">Upgrade for <br />15% Discount</h4>
              <Button className="w-full bg-white text-neutral-900 font-bold rounded-xl mt-2 h-10 hover:bg-neutral-100">
                Go Premium
              </Button>
            </div>
          </div>
          
          <div className="flex items-center gap-3 mt-6 px-2">
            <Avatar className="w-10 h-10 border-2 border-white shadow-sm">
              <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`} />
              <AvatarFallback>{user?.name?.[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-neutral-900 truncate">{user?.name}</p>
              <button onClick={logout} className="text-[10px] font-black text-neutral-400 uppercase tracking-widest hover:text-red-500 transition-colors">Sign Out</button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="h-20 bg-white border-b border-neutral-200 px-8 flex items-center justify-between lg:hidden shrink-0">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu className="w-6 h-6" />
            </Button>
            <h1 className="text-xl font-black tracking-tighter">DAYO'S</h1>
          </div>
          <Avatar className="w-10 h-10 border border-neutral-100">
            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`} />
          </Avatar>
        </header>

        <div className="flex-1 overflow-auto p-6 md:p-10 lg:p-12">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed inset-y-0 left-0 w-80 bg-white z-[51] lg:hidden flex flex-col"
            >
              <div className="p-8 flex justify-between items-center">
                <h1 className="text-2xl font-black tracking-tighter">DAYO'S</h1>
                <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-6 h-6" />
                </Button>
              </div>
              <ScrollArea className="flex-1 px-4">
                <div className="space-y-1.5">
                  {menuItems.map((item) => (
                    <SidebarItem
                      key={item.id}
                      icon={item.icon}
                      label={item.label}
                      active={activeTab === item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                    />
                  ))}
                </div>
              </ScrollArea>
              <div className="p-8 border-t border-neutral-100">
                <Button onClick={logout} className="w-full bg-neutral-900 text-white font-bold py-6 rounded-2xl flex items-center gap-2">
                  <LogOut className="w-5 h-5" />
                  Sign Out
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

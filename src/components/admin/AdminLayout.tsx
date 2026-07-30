import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  CreditCard, 
  BarChart3, 
  MessageSquare, 
  Bell, 
  Megaphone, 
  Wrench, 
  DollarSign, 
  Ticket, 
  History, 
  Settings, 
  LogOut,
  Menu,
  X,
  ChevronRight,
  Search
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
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
      "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group",
      active 
        ? "bg-neutral-900 text-white shadow-lg shadow-neutral-200" 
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

export const AdminLayout = ({ children, activeTab, setActiveTab }: any) => {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'courts', label: 'Courts', icon: Calendar },
    { id: 'reservations', label: 'Reservations', icon: History },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'reviews', label: 'Reviews', icon: MessageSquare },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'maintenance', label: 'Maintenance', icon: Wrench },
    { id: 'pricing', label: 'Pricing', icon: DollarSign },
    { id: 'promos', label: 'Promo Codes', icon: Ticket },
    { id: 'logs', label: 'Audit Logs', icon: Search },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-neutral-200">
        <div className="p-8">
          <h1 className="text-2xl font-black tracking-tighter">DAYO'S ADMIN</h1>
          <p className="text-[10px] uppercase font-black text-neutral-400 tracking-[0.2em] mt-1">Management Suite</p>
        </div>

        <ScrollArea className="flex-1 px-4">
          <div className="space-y-1 pb-8">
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

        <div className="p-4 border-t border-neutral-100">
          <div className="bg-neutral-50 rounded-2xl p-4 flex items-center gap-3">
            <Avatar className="w-10 h-10 border-2 border-white shadow-sm">
              <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`} />
              <AvatarFallback>{user?.name?.[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-neutral-900 truncate">{user?.name}</p>
              <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">{user?.role}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={logout} className="text-neutral-400 hover:text-red-600">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-neutral-200 px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4 lg:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu className="w-6 h-6" />
            </Button>
            <h1 className="text-xl font-black tracking-tighter">DAYO'S</h1>
          </div>
          
          <div className="hidden md:flex items-center gap-2 text-sm">
            <span className="text-neutral-400 font-medium capitalize">Management</span>
            <ChevronRight className="w-4 h-4 text-neutral-300" />
            <span className="text-neutral-900 font-bold capitalize">{activeTab}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-neutral-50 rounded-full border border-neutral-200">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-neutral-600">System Live</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-auto p-8">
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

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed inset-y-0 left-0 w-80 bg-white z-[51] lg:hidden flex flex-col"
            >
              <div className="p-8 flex justify-between items-center">
                <h1 className="text-2xl font-black tracking-tighter">DAYO'S ADMIN</h1>
                <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-6 h-6" />
                </Button>
              </div>
              <ScrollArea className="flex-1 px-4">
                <div className="space-y-1">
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

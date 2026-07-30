import React, { useState } from 'react';
import { 
  AdminLayout, 
  Dashboard, 
  UserManagement, 
  CourtManagement, 
  ReservationManagement, 
  PaymentManagement, 
  Analytics, 
  AuditLogs, 
  Settings,
  PromoCodeManagement,
  ReviewManagement,
  AnnouncementManagement,
  MaintenanceManagement,
  PricingManagement,
  NotificationManagement
} from './index';

export const AdminMainView = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'analytics': return <Analytics />;
      case 'users': return <UserManagement />;
      case 'courts': return <CourtManagement />;
      case 'reservations': return <ReservationManagement />;
      case 'payments': return <PaymentManagement />;
      case 'reviews': return <ReviewManagement />;
      case 'notifications': return <NotificationManagement />;
      case 'announcements': return <AnnouncementManagement />;
      case 'maintenance': return <MaintenanceManagement />;
      case 'pricing': return <PricingManagement />;
      case 'promos': return <PromoCodeManagement />;
      case 'logs': return <AuditLogs />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <AdminLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </AdminLayout>
  );
};

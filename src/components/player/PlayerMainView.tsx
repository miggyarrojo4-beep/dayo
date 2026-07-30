import React, { useState } from 'react';
import { 
  PlayerLayout, 
  PlayerDashboard, 
  PlayerReservations, 
  PlayerPayments, 
  PlayerFavorites, 
  PlayerReviews, 
  PlayerNotifications, 
  PlayerProfile,
  PlayerSettings
} from './index';

export const PlayerMainView = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <PlayerDashboard />;
      case 'reservations': return <PlayerReservations />;
      case 'payments': return <PlayerPayments />;
      case 'favorites': return <PlayerFavorites />;
      case 'reviews': return <PlayerReviews />;
      case 'notifications': return <PlayerNotifications />;
      case 'profile': return <PlayerProfile />;
      case 'settings': return <PlayerSettings />;
      default: return <PlayerDashboard />;
    }
  };

  return (
    <PlayerLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </PlayerLayout>
  );
};

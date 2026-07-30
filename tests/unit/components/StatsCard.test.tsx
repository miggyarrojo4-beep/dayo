import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { StatsCard } from '@/components/shared/StatsCard';
import { Users } from 'lucide-react';

describe('StatsCard', () => {
  it('renders the title and value', () => {
    render(
      <StatsCard 
        title="Active Users" 
        value="1,234" 
        icon={Users} 
      />
    );
    
    expect(screen.getByText('Active Users')).toBeInTheDocument();
    expect(screen.getByText('1,234')).toBeInTheDocument();
  });

  it('renders the trend when provided', () => {
    render(
      <StatsCard 
        title="Active Users" 
        value="1,234" 
        icon={Users} 
        trend={{ value: 12.5, isPositive: true }}
      />
    );
    
    expect(screen.getByText(/\+?12\.5%/)).toBeInTheDocument();
  });

  it('renders the description when provided', () => {
    render(
      <StatsCard 
        title="Active Users" 
        value="1,234" 
        icon={Users} 
        description="Since last month"
      />
    );
    
    expect(screen.getByText('Since last month')).toBeInTheDocument();
  });
});

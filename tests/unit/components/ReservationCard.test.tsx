import * as React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ReservationCard } from '@/components/shared/ReservationCard';

const mockReservation = {
  id: 'res_123',
  courtName: 'Alpha Court',
  date: new Date().toISOString(),
  startTime: '10:00',
  endTime: '11:00',
  status: 'confirmed' as const,
  price: 500,
};

describe('ReservationCard', () => {
  it('renders reservation details', () => {
    render(<ReservationCard reservation={mockReservation} />);
    
    expect(screen.getByText('Alpha Court')).toBeInTheDocument();
    expect(screen.getByText('10:00 - 11:00')).toBeInTheDocument();
    expect(screen.getByText('₱500')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<ReservationCard reservation={mockReservation} onClick={handleClick} />);
    
    fireEvent.click(screen.getByText('Alpha Court'));
    expect(handleClick).toHaveBeenCalled();
  });
});

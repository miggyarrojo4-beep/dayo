import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { PaymentCard } from '@/components/shared/PaymentCard';

const mockPayment = {
  id: 'pay_123',
  amount: 500,
  method: 'GCash',
  status: 'verified' as const,
  date: new Date().toISOString(),
  referenceNo: 'REF-123',
};

describe('PaymentCard', () => {
  it('renders payment details', () => {
    render(<PaymentCard payment={mockPayment} />);
    
    expect(screen.getByText('₱500')).toBeInTheDocument();
    expect(screen.getByText(/GCash/i)).toBeInTheDocument();
    expect(screen.getByText(/Verified/i)).toBeInTheDocument();
    expect(screen.getByText('REF-123')).toBeInTheDocument();
  });
});

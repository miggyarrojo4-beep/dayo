import * as React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { DatePicker } from '@/components/shared/DatePicker';

describe('DatePicker', () => {
  it('renders correctly with a date', () => {
    const date = new Date('2023-12-01');
    render(<DatePicker date={date} setDate={() => {}} />);
    
    // date-fns format PPP usually results in "December 1st, 2023"
    // We'll just check for the month and day to be safe across locales
    expect(screen.getByText(/December 1/i)).toBeInTheDocument();
  });

  it('renders placeholder when no date is provided', () => {
    render(<DatePicker date={undefined} setDate={() => {}} />);
    expect(screen.getByText('Pick a date')).toBeInTheDocument();
  });
});

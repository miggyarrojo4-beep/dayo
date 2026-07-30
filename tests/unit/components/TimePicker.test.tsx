import * as React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { TimePicker } from '@/components/shared/TimePicker';

describe('TimePicker', () => {
  it('renders time slots', () => {
    render(<TimePicker selectedTime="09:00" onChange={() => {}} />);
    expect(screen.getByText('09:00')).toBeInTheDocument();
    expect(screen.getByText('10:00')).toBeInTheDocument();
  });

  it('calls onChange when a time is selected', () => {
    const handleChange = jest.fn();
    render(<TimePicker selectedTime="09:00" onChange={handleChange} />);
    
    fireEvent.click(screen.getByText('10:00'));
    expect(handleChange).toHaveBeenCalledWith('10:00');
  });
});

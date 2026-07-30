import * as React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { SearchBar } from '@/components/shared/SearchBar';

describe('SearchBar', () => {
  it('renders with placeholder', () => {
    render(<SearchBar value="" onChange={() => {}} placeholder="Search courts..." />);
    expect(screen.getByPlaceholderText('Search courts...')).toBeInTheDocument();
  });

  it('calls onChange when typing', () => {
    const handleChange = jest.fn();
    render(<SearchBar value="" onChange={handleChange} />);
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Alpha' } });
    
    expect(handleChange).toHaveBeenCalledWith('Alpha');
  });

  it('shows clear button when value is present and calls onClear', () => {
    const handleClear = jest.fn();
    render(<SearchBar value="Alpha" onChange={() => {}} onClear={handleClear} />);
    
    const clearButton = screen.getByRole('button');
    fireEvent.click(clearButton);
    
    expect(handleClear).toHaveBeenCalled();
  });
});

import * as React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { FilterPanel } from '@/components/shared/FilterPanel';

const options = [
  { label: 'Type', key: 'type', items: ['Indoor', 'Outdoor'] },
];

describe('FilterPanel', () => {
  it('renders filter labels', () => {
    render(
      <FilterPanel 
        options={options} 
        selectedFilters={{}} 
        onFilterChange={() => {}} 
        onReset={() => {}}
      />
    );
    
    expect(screen.getByText('Type')).toBeInTheDocument();
  });

  it('calls onReset when reset button is clicked', () => {
    const handleReset = jest.fn();
    render(
      <FilterPanel 
        options={options} 
        selectedFilters={{ type: ['Indoor'] }} 
        onFilterChange={() => {}} 
        onReset={handleReset}
      />
    );
    
    fireEvent.click(screen.getByText('Clear All'));
    expect(handleReset).toHaveBeenCalled();
  });
});

import * as React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { DataTable } from '@/components/shared/DataTable';

const columns = [
  { header: 'Name', accessorKey: 'name' },
  { header: 'Type', accessorKey: 'type' },
];

const data = [
  { name: 'Court A', type: 'Indoor' },
  { name: 'Court B', type: 'Outdoor' },
];

describe('DataTable', () => {
  it('renders table headers and data', () => {
    render(<DataTable columns={columns} data={data} />);
    
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Type')).toBeInTheDocument();
    expect(screen.getByText('Court A')).toBeInTheDocument();
    expect(screen.getByText('Court B')).toBeInTheDocument();
  });

  it('filters data when searching', () => {
    render(<DataTable columns={columns} data={data} searchPlaceholder="Search..." />);
    
    const searchInput = screen.getByPlaceholderText('Search...');
    fireEvent.change(searchInput, { target: { value: 'Court A' } });
    
    expect(screen.getByText('Court A')).toBeInTheDocument();
    expect(screen.queryByText('Court B')).not.toBeInTheDocument();
  });

  it('calls onRowClick when a row is clicked', () => {
    const handleRowClick = jest.fn();
    render(<DataTable columns={columns} data={data} onRowClick={handleRowClick} />);
    
    const row = screen.getByText('Court A').closest('tr');
    if (row) fireEvent.click(row);
    
    expect(handleRowClick).toHaveBeenCalledWith(data[0]);
  });
});

import * as React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ConfirmationDialog } from '@/components/shared/ConfirmationDialog';

describe('ConfirmationDialog', () => {
  it('renders title and description', () => {
    render(
      <ConfirmationDialog 
        isOpen={true} 
        onOpenChange={() => {}} 
        title="Are you sure?" 
        description="This will delete the item."
        onConfirm={() => {}}
      />
    );
    
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();
    expect(screen.getByText('This will delete the item.')).toBeInTheDocument();
  });

  it('calls onConfirm when confirm button is clicked', () => {
    const handleConfirm = jest.fn();
    render(
      <ConfirmationDialog 
        isOpen={true} 
        onOpenChange={() => {}} 
        title="Confirm"
        description="Are you sure you want to proceed?"
        onConfirm={handleConfirm}
        confirmText="Yes, delete"
      />
    );
    
    fireEvent.click(screen.getByText('Yes, delete'));
    expect(handleConfirm).toHaveBeenCalled();
  });
});

import * as React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Modal } from '@/components/shared/Modal';

describe('Modal', () => {
  it('renders title and description when open', () => {
    render(
      <Modal 
        isOpen={true} 
        onOpenChange={() => {}} 
        title="Test Modal" 
        description="Test Description"
      >
        <div>Content</div>
      </Modal>
    );
    
    expect(screen.getByText('Test Modal')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('does not render when closed', () => {
    render(
      <Modal 
        isOpen={false} 
        onOpenChange={() => {}} 
        title="Test Modal"
      >
        <div>Content</div>
      </Modal>
    );
    
    expect(screen.queryByText('Test Modal')).not.toBeInTheDocument();
  });
});

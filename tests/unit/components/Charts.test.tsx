import * as React from 'react';
import { render } from '@testing-library/react';
import { Chart } from '@/components/shared/Charts';

const data = [
  { name: 'Jan', value: 100 },
  { name: 'Feb', value: 200 },
];

describe('Chart', () => {
  it('renders area chart', () => {
    const { container } = render(
      <Chart 
        type="area" 
        data={data} 
        dataKey="value" 
        categoryKey="name" 
      />
    );
    expect(container).toBeInTheDocument();
  });

  it('renders bar chart', () => {
    const { container } = render(
      <Chart 
        type="bar" 
        data={data} 
        dataKey="value" 
        categoryKey="name" 
      />
    );
    expect(container).toBeInTheDocument();
  });

  it('renders pie chart', () => {
    const { container } = render(
      <Chart 
        type="pie" 
        data={data} 
        dataKey="value" 
        categoryKey="name" 
      />
    );
    expect(container).toBeInTheDocument();
  });
});

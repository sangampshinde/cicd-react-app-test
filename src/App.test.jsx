import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import App from './App';

test('Check whether heading is displayed', () => {
  render(<App />);

  const heading = screen.getByText('Hi I am Sangam');

  expect(heading).toBeInTheDocument();
});
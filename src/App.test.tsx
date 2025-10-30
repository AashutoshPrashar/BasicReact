import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App Component', () => {
  it('renders welcome message', () => {
    render(<App />);
    const welcomeElement = screen.getByText(/Welcome to BasicReact/i);
    expect(welcomeElement).toBeInTheDocument();
  });

  it('renders features section', () => {
    render(<App />);
    const featuresHeading = screen.getByRole('heading', { name: /Features/i });
    expect(featuresHeading).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    render(<App />);
    const homeLink = screen.getByRole('link', { name: /Home/i });
    const featuresLink = screen.getByRole('link', { name: /^Features$/i });
    expect(homeLink).toBeInTheDocument();
    expect(featuresLink).toBeInTheDocument();
  });
});
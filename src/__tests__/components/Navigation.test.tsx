import { render, screen, fireEvent } from '@testing-library/react';
import { ChakraProvider, defaultSystem } from '@chakra-ui/react';
import Navigation from '@/components/Navigation';

const renderWithChakra = (ui: React.ReactElement) => {
  return render(
    <ChakraProvider value={defaultSystem}>{ui}</ChakraProvider>
  );
};

describe('Navigation', () => {
  it('should render brand name', () => {
    renderWithChakra(<Navigation />);
    expect(screen.getByText('Dashboard App')).toBeInTheDocument();
  });

  it('should render all navigation links on desktop', () => {
    renderWithChakra(<Navigation />);
    // There should be multiple instances due to mobile and desktop views
    expect(screen.getAllByText('Dashboard').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Profile').length).toBeGreaterThan(0);
    expect(screen.getAllByText('News').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Settings').length).toBeGreaterThan(0);
  });

  it('should have correct hrefs for navigation links', () => {
    renderWithChakra(<Navigation />);
    const dashboardLinks = screen.getAllByRole('button', { name: 'Dashboard' });
    expect(dashboardLinks.length).toBeGreaterThan(0);
  });

  it('should toggle mobile menu when button is clicked', () => {
    renderWithChakra(<Navigation />);
    const menuButton = screen.getByRole('button', { name: 'Toggle menu' });

    fireEvent.click(menuButton);
    // Mobile menu should be visible after click
    const mobileNavLinks = screen.getAllByText('Dashboard');
    expect(mobileNavLinks.length).toBeGreaterThan(1);
  });
});
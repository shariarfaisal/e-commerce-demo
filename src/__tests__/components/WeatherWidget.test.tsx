import { render, screen } from '@testing-library/react';
import { ChakraProvider, defaultSystem } from '@chakra-ui/react';
import WeatherWidget from '@/components/WeatherWidget';
import type { WeatherData } from '@/types';

const mockWeatherData: WeatherData = {
  location: 'New York',
  temperature: 22,
  feels_like: 20,
  humidity: 65,
  description: 'partly cloudy',
  icon: '02d',
  wind_speed: 3.5,
};

const renderWithChakra = (ui: React.ReactElement) => {
  return render(
    <ChakraProvider value={defaultSystem}>{ui}</ChakraProvider>
  );
};

describe('WeatherWidget', () => {
  it('should render loading state', () => {
    renderWithChakra(<WeatherWidget weather={null} loading={true} />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('should render error state when weather is null and not loading', () => {
    renderWithChakra(<WeatherWidget weather={null} loading={false} />);
    expect(screen.getByText('Unable to load weather data')).toBeInTheDocument();
  });

  it('should render weather data correctly', () => {
    renderWithChakra(<WeatherWidget weather={mockWeatherData} />);

    expect(screen.getByText('New York')).toBeInTheDocument();
    expect(screen.getByText('22°C')).toBeInTheDocument();
    expect(screen.getByText('partly cloudy')).toBeInTheDocument();
    expect(screen.getByText('20°C')).toBeInTheDocument();
    expect(screen.getByText('65%')).toBeInTheDocument();
    expect(screen.getByText('3.5 m/s')).toBeInTheDocument();
  });

  it('should render all weather details', () => {
    renderWithChakra(<WeatherWidget weather={mockWeatherData} />);

    expect(screen.getByText('Feels like')).toBeInTheDocument();
    expect(screen.getByText('Humidity')).toBeInTheDocument();
    expect(screen.getByText('Wind Speed')).toBeInTheDocument();
  });
});
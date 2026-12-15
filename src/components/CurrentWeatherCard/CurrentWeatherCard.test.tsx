import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CurrentWeatherCard from './CurrentWeatherCard';
import type { WeatherData } from '../../utils/types';

const mockWeather: WeatherData = {
  cityName: 'Минск',
  country: 'Беларусь',
  latitude: 53.9,
  longitude: 27.56,
  tempC: 20.4,
  apparentTemp: 19,
  humidity: 60,
  pressure: 1000,
  wind: 5,
  code: 0,
};

describe('CurrentWeatherCard', () => {
  it('renders nothing when weather is null and not loading or error', () => {
    const { container } = render(
      <CurrentWeatherCard weather={null} isLoading={false} error={null} />,
    );

    expect(container.firstChild).toBeNull();
  });

  it('renders loading skeleton when isLoading is true', () => {
    const { container } = render(
      <CurrentWeatherCard weather={null} isLoading={true} error={null} />,
    );

    expect(container.firstChild).not.toBeNull();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('renders error alert when error message is provided', () => {
    render(<CurrentWeatherCard weather={null} isLoading={false} error="Город не найден" />);

    expect(screen.getByRole('alert')).toHaveTextContent('Город не найден');
  });
});

describe('CurrentWeatherCard', () => {
  it('renders metric weather details and triggers onToggleSave on button click', () => {
    const onToggleSave = vi.fn();

    render(
      <CurrentWeatherCard
        weather={mockWeather}
        units="metric"
        isSaved={false}
        isLoading={false}
        error={null}
        onToggleSave={onToggleSave}
      />,
    );

    expect(screen.getByText('Минск, Беларусь')).toBeInTheDocument();
    expect(screen.getByText('20°C')).toBeInTheDocument();
    expect(screen.getByText('Ясно')).toBeInTheDocument();
    expect(screen.getByText(/750/u)).toBeInTheDocument();
    expect(screen.getByText(/5 м\/с/u)).toBeInTheDocument();

    const saveButton = screen.getByRole('button', { name: /сохранить/iu });
    fireEvent.click(saveButton);
    expect(onToggleSave).toHaveBeenCalledTimes(1);
  });

  it('renders imperial units and saved badge when isSaved is true', () => {
    render(
      <CurrentWeatherCard
        weather={{ ...mockWeather, tempC: 68, wind: 11 }}
        units="imperial"
        isSaved={true}
        isLoading={false}
        error={null}
      />,
    );

    expect(screen.getByText('68°F')).toBeInTheDocument();
    expect(screen.getByText(/11 mph/u)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /сохранено/iu })).toBeInTheDocument();
  });
});

describe('CurrentWeatherCard', () => {
  it('renders loading skeleton when isLoading is true', () => {
    const { container } = render(
      <CurrentWeatherCard weather={null} isLoading={true} error={null} />,
    );

    expect(container.firstChild).toHaveAttribute('aria-busy', 'true');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});

import { useState, useEffect } from 'react';
import { WeatherData } from '../types';

const OPENWEATHER_API_KEY = 'demo-key'; // Replace with actual API key in production

export function useWeather(zipCode?: string) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!zipCode) return;

    const fetchWeather = async () => {
      setLoading(true);
      setError(null);

      try {
        // In a real implementation, you would call the OpenWeatherMap API
        // For demo purposes, we'll use mock data
        const mockWeather: WeatherData = {
          current: {
            temperature: 72,
            humidity: 65,
            description: 'Partly cloudy',
            icon: '02d',
          },
          forecast: [
            {
              date: new Date(),
              high: 75,
              low: 62,
              description: 'Sunny',
              icon: '01d',
              precipitationChance: 10,
              precipitation: 0,
            },
            {
              date: new Date(Date.now() + 24 * 60 * 60 * 1000),
              high: 78,
              low: 65,
              description: 'Light rain',
              icon: '10d',
              precipitationChance: 80,
              precipitation: 0.3,
            },
            // ... more forecast days
          ],
          rainfall: {
            today: 0,
            yesterday: 0.1,
            thisWeek: 0.5,
          },
        };

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setWeather(mockWeather);
      } catch (err) {
        setError('Failed to fetch weather data');
        console.error('Weather fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [zipCode]);

  return { weather, loading, error };
}
import React, { useState, useEffect } from 'react';
import { weatherAPI } from './api';
import { WeatherResponse } from './types';
import { WeatherCard } from './weathercard';
import { WeatherSearch } from './weathersearch';
import { Loading } from '../common/loading';
import { ErrorMessage } from '../common/errormessage';

export const WeatherContainer: React.FC = () => {
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentCity, setCurrentCity] = useState('Rīga');

  useEffect(() => {
    fetchWeather(currentCity);
  }, [currentCity]);

  const fetchWeather = async (city: string) => {
    setLoading(true);
    setError(null);

    try {
      const data = await weatherAPI.getWeatherByCity(city);
      setWeather(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Radās nezināma kļūda'
      );
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    fetchWeather(currentCity);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <WeatherSearch onCitySelect={setCurrentCity} />

      <div className="mt-8">
        {loading && <Loading />}
        {error && <ErrorMessage message={error} onRetry={handleRetry} />}
        {weather && <WeatherCard weather={weather} />}
      </div>
    </div>
  );
};

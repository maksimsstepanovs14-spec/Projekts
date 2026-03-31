import React from 'react';
import { WeatherResponse } from './types';

interface WeatherCardProps {
  weather: WeatherResponse;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ weather }) => {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`;

  return (
    <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg shadow-lg p-8 text-white">
      <h2 className="text-3xl font-bold mb-2">{weather.name}</h2>
      <p className="text-blue-100 mb-6">{weather.weather[0].description}</p>

      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center">
          <img src={iconUrl} alt="Laikapstākļi" className="w-20 h-20" />
          <div className="ml-4">
            <p className="text-6xl font-bold">{Math.round(weather.main.temp)}°C</p>
            <p className="text-blue-100">Jūtas kā {Math.round(weather.main.feels_like)}°C</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-500 bg-opacity-50 rounded p-4">
          <p className="text-blue-100">Mitrums</p>
          <p className="text-2xl font-bold">{weather.main.humidity}%</p>
        </div>
        <div className="bg-blue-500 bg-opacity-50 rounded p-4">
          <p className="text-blue-100">Vēja ātrums</p>
          <p className="text-2xl font-bold">{weather.wind.speed} m/s</p>
        </div>
        <div className="bg-blue-500 bg-opacity-50 rounded p-4">
          <p className="text-blue-100">Spiediena</p>
          <p className="text-2xl font-bold">{weather.main.pressure} hPa</p>
        </div>
        <div className="bg-blue-500 bg-opacity-50 rounded p-4">
          <p className="text-blue-100">Redzamība</p>
          <p className="text-2xl font-bold">{(weather.visibility / 1000).toFixed(1)} km</p>
        </div>
      </div>
    </div>
  );
};
import React, { useState } from 'react';
import { weatherAPI } from './api';
import { CitySearchResult } from './types';

interface WeatherSearchProps {
  onCitySelect: (city: string) => void;
}

export const WeatherSearch: React.FC<WeatherSearchProps> = ({
  onCitySelect,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<CitySearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (value: string) => {
    setSearchQuery(value);

    if (value.length < 2) {
      setSuggestions([]);
      return;
    }

    setLoading(true);
    try {
      const results = await weatherAPI.searchCities(value);
      setSuggestions(results);
    } catch (error) {
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCity = (city: CitySearchResult) => {
    onCitySelect(city.name);
    setSearchQuery('');
    setSuggestions([]);
  };

  return (
    <div className="relative w-full">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Meklēt pilsētu..."
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg mt-1 shadow-lg z-10">
          {suggestions.map((city) => (
            <button
              key={`${city.name}-${city.country}`}
              onClick={() => handleSelectCity(city)}
              className="w-full text-left px-4 py-2 hover:bg-gray-100 border-b last:border-b-0"
            >
              {city.name}, {city.country}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
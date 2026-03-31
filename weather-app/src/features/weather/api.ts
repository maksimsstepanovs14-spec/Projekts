import axios from 'axios';
import { WeatherResponse, CitySearchResult } from './types';

const API_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org';

if (!API_KEY) {
  throw new Error('REACT_APP_OPENWEATHER_API_KEY nav definēts .env failā');
}

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const weatherAPI = {
  // Iegūt laikapstākļus pēc pilsētas nosaukuma
  getWeatherByCity: async (city: string): Promise<WeatherResponse> => {
    try {
      const response = await axiosInstance.get<WeatherResponse>(
        '/data/2.5/weather',
        {
          params: {
            q: city,
            appid: API_KEY,
            units: 'metric', // Celsius
          },
        }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Neizdevās iegūt laikapstākļus pilsētai: ${city}`);
    }
  },

  // Iegūt laikapstākļus pēc koordinātām
  getWeatherByCoordinates: async (
    lat: number,
    lon: number
  ): Promise<WeatherResponse> => {
    try {
      const response = await axiosInstance.get<WeatherResponse>(
        '/data/2.5/weather',
        {
          params: {
            lat,
            lon,
            appid: API_KEY,
            units: 'metric',
          },
        }
      );
      return response.data;
    } catch (error) {
      throw new Error('Neizdevās iegūt laikapstākļus pēc koordinātām');
    }
  },

  // Meklēt pilsētas
  searchCities: async (query: string): Promise<CitySearchResult[]> => {
    try {
      const response = await axiosInstance.get<CitySearchResult[]>(
        '/geo/1.0/direct',
        {
          params: {
            q: query,
            limit: 5,
            appid: API_KEY,
          },
        }
      );
      return response.data;
    } catch (error) {
      throw new Error('Neizdevās meklēt pilsētas');
    }
  },
};
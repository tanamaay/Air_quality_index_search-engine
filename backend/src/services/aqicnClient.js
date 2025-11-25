import axios from 'axios';
import config from '../config.js';

const api = axios.create({
  baseURL: config.aqicn.baseUrl,
  timeout: 15000
});

export async function fetchCityAirQuality(cityName) {
  if (!config.aqicn.token) {
    throw new Error('Missing AQICN token. Please set AQICN_TOKEN.');
  }

  const trimmedCity = cityName.trim();
  if (!trimmedCity) {
    throw new Error('City name cannot be empty');
  }

  // Try different city name variations for better matching
  const cityVariations = [
    trimmedCity,
    trimmedCity.toLowerCase(),
    trimmedCity.replace(/\s+/g, '-'), // Replace spaces with hyphens
    trimmedCity.replace(/\s+/g, ''),  // Remove spaces
  ];

  // Remove duplicates
  const uniqueVariations = [...new Set(cityVariations)];

  let lastError = null;

  for (const cityVar of uniqueVariations) {
    try {
      const encodedCity = encodeURIComponent(cityVar);
      const endpoint = `/${encodedCity}/?token=${config.aqicn.token}`;
      
      const { data } = await api.get(endpoint);

      if (data.status === 'ok' && data.data) {
        return data.data;
      }

      // If status is not ok, try next variation
      if (data.status === 'error') {
        lastError = new Error(data.data || 'City not found');
        continue;
      }
    } catch (error) {
      // Network or other errors - log but try next variation
      if (error.response?.status === 404 || error.response?.status === 400) {
        lastError = error;
        continue;
      }
      // For other errors, throw immediately
      throw error;
    }
  }

  // If all variations failed, throw the last error
  if (lastError) {
    lastError.statusCode = 404;
    throw lastError;
  }

  throw new Error(`Failed to fetch air quality data for "${trimmedCity}"`);
}


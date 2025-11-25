import aqiCache from '../cache/aqiCache.js';
import mapAirQualityPayload from '../utils/airQualityMapper.js';
import { fetchCityAirQuality } from './aqicnClient.js';

export async function getAirQualityForCity(city) {
  const cacheHit = aqiCache.get(city);
  if (cacheHit) {
    return { ...cacheHit, meta: { cached: true, cacheStats: aqiCache.stats() } };
  }

  try {
    const raw = await fetchCityAirQuality(city);
    
    if (!raw || typeof raw !== 'object') {
      throw new Error(`Invalid response from API for city: ${city}`);
    }

    const mapped = mapAirQualityPayload(raw);
    aqiCache.set(city, mapped);
    return { ...mapped, meta: { cached: false, cacheStats: aqiCache.stats() } };
  } catch (error) {
    // Re-throw with more context
    error.message = `Failed to get air quality for "${city}": ${error.message}`;
    throw error;
  }
}


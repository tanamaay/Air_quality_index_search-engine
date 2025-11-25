import type { AirQualityResponse } from '../types/airQuality';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || 'http://localhost:5000';

export async function fetchAirQuality(city: string): Promise<AirQualityResponse> {
  const response = await fetch(
    `${API_BASE_URL}/api/air-quality?city=${encodeURIComponent(city)}`
  );

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    const message = payload?.error || 'Unable to fetch air quality right now.';
    throw new Error(message);
  }

  return response.json();
}


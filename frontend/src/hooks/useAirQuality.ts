import { useCallback, useState } from 'react';
import { fetchAirQuality } from '../api/airQuality';
import type { AirQualityResponse } from '../types/airQuality';

interface HookState {
  data: AirQualityResponse | null;
  loading: boolean;
  error: string | null;
  lastCity: string;
}

export function useAirQuality() {
  const [state, setState] = useState<HookState>({
    data: null,
    loading: false,
    error: null,
    lastCity: ''
  });

  const search = useCallback(async (city: string) => {
    const cleanCity = city.trim();
    if (!cleanCity) return;

    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const result = await fetchAirQuality(cleanCity);
      setState({
        data: result,
        loading: false,
        error: null,
        lastCity: cleanCity
      });
    } catch (error) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Unexpected error occurred.'
      }));
    }
  }, []);

  return {
    ...state,
    search
  };
}


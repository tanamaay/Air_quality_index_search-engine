export interface CityInfo {
  name: string;
  geo: [number, number] | number[];
  url?: string;
}

export interface Category {
  label: string;
  color: string;
  message: string;
  max: number;
}

export interface Pollutant {
  key: string;
  label: string;
  value: number;
  unit?: string;
}

export interface WeatherStats {
  temperature: number | null;
  pressure: number | null;
  humidity: number | null;
  wind: number | null;
}

export interface TimeInfo {
  iso?: string;
  timezone?: string;
}

export interface Attribution {
  name: string;
  url?: string;
}

export interface CacheMeta {
  cached: boolean;
  cacheStats: {
    size: number;
    max: number;
  };
}

export interface AirQualityResponse {
  city: CityInfo;
  aqi: number | null;
  category: Category | null;
  dominantPollutant: string | null;
  pollutants: Pollutant[];
  weather: WeatherStats;
  time: TimeInfo;
  attributions: Attribution[];
  meta: CacheMeta;
}


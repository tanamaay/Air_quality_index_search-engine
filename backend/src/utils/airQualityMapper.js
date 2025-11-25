const airQualityScale = [
  { max: 50, label: 'Good', color: '#55a84f', message: 'Air quality is considered satisfactory.' },
  { max: 100, label: 'Moderate', color: '#a3c853', message: 'Acceptable; some pollutants may be a concern for sensitive people.' },
  { max: 150, label: 'Unhealthy for Sensitive Groups', color: '#fff833', message: 'General public is not likely affected.' },
  { max: 200, label: 'Unhealthy', color: '#f29c33', message: 'Everyone may begin to experience adverse effects.' },
  { max: 300, label: 'Very Unhealthy', color: '#e93f33', message: 'Health warnings of emergency conditions.' },
  { max: Infinity, label: 'Hazardous', color: '#b4336c', message: 'Health alert: everyone may experience more serious effects.' }
];

function getCategory(aqi) {
  return airQualityScale.find((bucket) => aqi <= bucket.max);
}

function extractPollutants(iaqi = {}) {
  const interestingKeys = ['pm25', 'pm10', 'o3', 'no2', 'so2', 'co'];
  return interestingKeys
    .filter((key) => iaqi[key])
    .map((key) => ({
      key,
      label: key.toUpperCase(),
      value: iaqi[key].v,
      unit: 'µg/m³'
    }));
}

export default function mapAirQualityPayload(raw) {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Invalid API response: expected object');
  }

  const aqiValue = raw.aqi ?? null;
  const category = typeof aqiValue === 'number' ? getCategory(aqiValue) : null;

  // Handle different city name formats from API
  let cityName = 'Unknown';
  if (raw.city?.name) {
    cityName = raw.city.name;
  } else if (typeof raw.city === 'string') {
    cityName = raw.city;
  } else if (raw.name) {
    cityName = raw.name;
  }

  return {
    aqi: aqiValue,
    category,
    dominantPollutant: raw.dominentpol || raw.dominantPollutant || null,
    city: {
      name: cityName,
      geo: raw.city?.geo || (Array.isArray(raw.city) ? raw.city : []),
      url: raw.city?.url || null
    },
    attributions: Array.isArray(raw.attributions) ? raw.attributions : [],
    pollutants: extractPollutants(raw.iaqi || {}),
    weather: {
      temperature: raw.iaqi?.t?.v ?? raw.weather?.temp ?? null,
      pressure: raw.iaqi?.p?.v ?? raw.weather?.pressure ?? null,
      humidity: raw.iaqi?.h?.v ?? raw.weather?.humidity ?? null,
      wind: raw.iaqi?.w?.v ?? raw.weather?.wind ?? null
    },
    time: {
      iso: raw.time?.iso || raw.time?.s || null,
      timezone: raw.time?.tz || raw.time?.timezone || null
    }
  };
}


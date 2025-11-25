import type { AirQualityResponse, Pollutant } from '../types/airQuality';
import { formatDateTime, formatNumber } from '../utils/format';

interface Props {
  data: AirQualityResponse;
}

const pollutantLabels: Record<string, string> = {
  pm25: 'PM2.5',
  pm10: 'PM10',
  o3: 'Ozone (O₃)',
  no2: 'Nitrogen Dioxide (NO₂)',
  so2: 'Sulfur Dioxide (SO₂)',
  co: 'Carbon Monoxide (CO)'
};

function PollutantBadge({ pollutant }: { pollutant: Pollutant }) {
  return (
    <div className="pollutant-badge">
      <span className="label">{pollutantLabels[pollutant.key] || pollutant.label}</span>
      <span className="value">{formatNumber(pollutant.value, pollutant.unit)}</span>
    </div>
  );
}

function WeatherStat({
  label,
  value,
  unit
}: {
  label: string;
  value: number | null;
  unit?: string;
}) {
  return (
    <div className="stat-tile">
      <p className="stat-label">{label}</p>
      <p className="stat-value">{formatNumber(value, unit)}</p>
    </div>
  );
}

export default function AirQualityCard({ data }: Props) {
  const { city, aqi, category, dominantPollutant, pollutants, weather, time, attributions, meta } =
    data;

  return (
    <article className="aq-card">
      <header className="aq-card__header">
        <div>
          <p className="eyebrow">Latest reading</p>
          <h2>{city.name}</h2>
          {time.iso && (
            <p className="timestamp">Updated {formatDateTime(time.iso, time.timezone)}</p>
          )}
        </div>
        {city.url && (
          <a className="city-link" href={city.url} target="_blank" rel="noreferrer">
            View station
          </a>
        )}
      </header>

      <section className="aq-card__hero" style={{ borderColor: category?.color }}>
        <div className="aqi-value">
          <span className="label">AQI</span>
          <span className="value">{aqi ?? 'N/A'}</span>
        </div>
        {category && (
          <div className="aqi-category" style={{ background: category.color }}>
            <p className="category-name">{category.label}</p>
            <p className="category-detail">{category.message}</p>
          </div>
        )}
        <div className="meta">
          <p>
            Dominant pollutant:{' '}
            <strong>{dominantPollutant ? dominantPollutant.toUpperCase() : 'Unknown'}</strong>
          </p>
          <p>{meta.cached ? 'Served from cache' : 'Live data'}</p>
        </div>
      </section>

      <section className="aq-card__grid">
        <div>
          <h3>Key Pollutants</h3>
          <div className="pollutant-grid">
            {pollutants.length ? (
              pollutants.map((pollutant) => (
                <PollutantBadge key={pollutant.key} pollutant={pollutant} />
              ))
            ) : (
              <p className="muted">No pollutant data available.</p>
            )}
          </div>
        </div>

        <div>
          <h3>Weather Snapshot</h3>
          <div className="stat-grid">
            <WeatherStat label="Temperature" value={weather.temperature} unit="°C" />
            <WeatherStat label="Humidity" value={weather.humidity} unit="%" />
            <WeatherStat label="Pressure" value={weather.pressure} unit="hPa" />
            <WeatherStat label="Wind" value={weather.wind} unit="m/s" />
          </div>
        </div>

        <div>
          <h3>Sources & Credits</h3>
          <ul className="attribution-list">
            {attributions.map((item) => (
              <li key={item.name}>
                {item.url ? (
                  <a href={item.url} target="_blank" rel="noreferrer">
                    {item.name}
                  </a>
                ) : (
                  item.name
                )}
              </li>
            ))}
          </ul>
          <p className="meta-note">
            Cache usage {meta.cacheStats.size}/{meta.cacheStats.max} entries.
          </p>
        </div>
      </section>
    </article>
  );
}


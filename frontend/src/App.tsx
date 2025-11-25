import { useAirQuality } from './hooks/useAirQuality';
import SearchForm from './components/SearchForm';
import AirQualityCard from './components/AirQualityCard';
import './App.css';

export default function App() {
  const { data, error, loading, search, lastCity } = useAirQuality();

  return (
    <div className="app-shell">
      <header className="hero">
        <p className="pill">Air Quality Explorer</p>
        <h1>Search the Air Quality Index for any city</h1>
        <p>Powered by the AQICN API with smart caching on the server.</p>
      </header>

      <section className="search-section">
        <SearchForm onSearch={search} loading={loading} />
        {error && <p className="error">{error}</p>}
      </section>

      <section className="results-section">
        {data ? (
          <AirQualityCard data={data} />
        ) : (
          <div className="empty-state">
            <p>Start typing a city to explore its latest air quality insights.</p>
            <p className="hint">Try “Delhi”, “San Francisco” or “Paris”.</p>
          </div>
        )}
      </section>

      {lastCity && (
        <footer className="footer">
          Showing results for <strong>{lastCity}</strong>
        </footer>
      )}
    </div>
  );
}


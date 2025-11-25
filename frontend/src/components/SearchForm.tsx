import { useState } from 'react';
import type { FormEvent } from 'react';

interface Props {
  onSearch: (city: string) => void;
  loading: boolean;
}

export default function SearchForm({ onSearch, loading }: Props) {
  const [value, setValue] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSearch(value);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search for a city e.g. Delhi, Los Angeles, Nairobi"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        aria-label="City name"
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Searching…' : 'Search'}
      </button>
    </form>
  );
}


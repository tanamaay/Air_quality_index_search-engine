# Air Quality Index Search Engine

A full-stack application for searching and displaying Air Quality Index (AQI) data by city name. Built with Node.js/Express backend and React/TypeScript frontend.

## Features

- 🔍 Search for air quality data by city name
- 📊 Display comprehensive AQI information including:
  - Real-time AQI value with health category
  - Key pollutants (PM2.5, PM10, O3, NO2, SO2, CO)
  - Weather snapshot (temperature, humidity, pressure, wind)
  - Data attributions and sources
  - Cache statistics
-  Intelligent caching system for faster repeated queries
-  Modern, responsive UI with rich visualizations
-  RESTful API following best practices

## Technology Stack

### Backend
- **Node.js** with **Express.js** - RESTful API server
- **Axios** - HTTP client for external API calls
- **LRU Cache** - In-memory caching with TTL and max entries
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Modern styling with responsive design

## API Provider

This application uses the **World Air Quality Index (WAQI) API** from [aqicn.org](https://aqicn.org/api/).

### API Documentation
- **Base URL**: `https://api.waqi.info/feed`
- **Endpoint Format**: `/{city}/?token={token}`
- **Authentication**: Token-based (free token available at [aqicn.org/data-platform/token/](https://aqicn.org/data-platform/token/))
- **Rate Limit**: 1,000 requests per second (default quota)
- **Response Format**: JSON

### API Response Structure
The WAQI API returns data in the following structure:
```json
{
  "status": "ok",
  "data": {
    "aqi": 155,
    "city": {
      "name": "City Name",
      "geo": [lat, lon],
      "url": "station_url"
    },
    "iaqi": {
      "pm25": {"v": 155},
      "pm10": {"v": 65},
      "o3": {"v": 18.3},
      ...
    },
    "time": {
      "iso": "2025-11-24T14:30:00+05:30",
      "tz": "+05:30"
    },
    "attributions": [...]
  }
}
```

## Project Structure

```
project/
├── backend/
│   ├── src/
│   │   ├── cache/
│   │   │   └── aqiCache.js          # LRU cache implementation
│   │   ├── routes/
│   │   │   └── airQualityRoutes.js  # API routes
│   │   ├── services/
│   │   │   ├── aqicnClient.js       # External API client
│   │   │   └── airQualityService.js # Business logic
│   │   ├── utils/
│   │   │   └── airQualityMapper.js  # Data transformation
│   │   ├── app.js                   # Express app setup
│   │   ├── config.js                # Configuration
│   │   └── server.js                # Server entry point
│   ├── .env.example                 # Environment variables template
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── airQuality.ts        # API client
│   │   ├── components/
│   │   │   ├── AirQualityCard.tsx  # Main display component
│   │   │   └── SearchForm.tsx      # Search input component
│   │   ├── hooks/
│   │   │   └── useAirQuality.ts    # Custom React hook
│   │   ├── types/
│   │   │   └── airQuality.ts       # TypeScript types
│   │   ├── utils/
│   │   │   └── format.ts           # Formatting utilities
│   │   ├── App.tsx                 # Main app component
│   │   ├── main.tsx                # Entry point
│   │   └── index.css               # Global styles
│   ├── .env.example                # Environment variables template
│   └── package.json
│
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- AQICN API token ([Get one here](https://aqicn.org/data-platform/token/))

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from example:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
AQICN_TOKEN=your_token_here
PORT=5000
CACHE_TTL_MS=300000
CACHE_MAX_ENTRIES=50
```

5. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (optional, defaults to localhost:5000):
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
VITE_API_BASE_URL=http://localhost:5000
```

5. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or next available port)

## API Endpoints

### GET `/api/air-quality?city={cityName}`

Search for air quality data by city name.

**Query Parameters:**
- `city` (required): Name of the city to search for

**Response:**
```json
{
  "city": {
    "name": "City Name",
    "geo": [latitude, longitude],
    "url": "station_url"
  },
  "aqi": 155,
  "category": {
    "label": "Unhealthy",
    "color": "#f29c33",
    "message": "Everyone may begin to experience adverse effects."
  },
  "dominantPollutant": "pm25",
  "pollutants": [
    {
      "key": "pm25",
      "label": "PM25",
      "value": 155,
      "unit": "µg/m³"
    },
    ...
  ],
  "weather": {
    "temperature": 19,
    "humidity": 39,
    "pressure": 1019,
    "wind": 3.6
  },
  "time": {
    "iso": "2025-11-24T14:30:00+05:30",
    "timezone": "+05:30"
  },
  "attributions": [...],
  "meta": {
    "cached": false,
    "cacheStats": {
      "size": 1,
      "max": 50
    }
  }
}
```

**Error Responses:**
- `400`: Bad request (missing city parameter)
- `404`: City not found
- `500`: Internal server error

### GET `/health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "cache": {
    "ttlMs": 300000,
    "maxEntries": 50
  },
  "timestamp": "2025-11-24T14:30:00.000Z"
}
```

## Caching Strategy

The application implements an **LRU (Least Recently Used) cache** with the following features:

- **TTL (Time To Live)**: Default 5 minutes (300,000ms)
- **Max Entries**: Default 50 cities
- **Cache Key**: Normalized city name (lowercase, trimmed)
- **Automatic Eviction**: Oldest entries removed when max capacity reached
- **Cache Statistics**: Included in API response metadata

### Cache Configuration

Configure via environment variables:
- `CACHE_TTL_MS`: Cache expiration time in milliseconds
- `CACHE_MAX_ENTRIES`: Maximum number of cached entries

## Code Quality & Best Practices

### Backend
- ✅ Modular architecture with separation of concerns
- ✅ Error handling with proper HTTP status codes
- ✅ Input validation and sanitization
- ✅ Environment-based configuration
- ✅ RESTful API design
- ✅ Efficient caching implementation
- ✅ TypeScript-ready (JSDoc comments)

### Frontend
- ✅ TypeScript for type safety
- ✅ Component-based architecture
- ✅ Custom React hooks for state management
- ✅ Error boundaries and loading states
- ✅ Responsive design
- ✅ Accessible UI components
- ✅ Clean code structure

## Performance Optimizations

1. **Caching**: Reduces API calls for repeated queries
2. **City Name Variations**: Tries multiple formats for better matching
3. **Request Timeout**: 15-second timeout prevents hanging requests
4. **Efficient Data Mapping**: Minimal processing overhead
5. **Frontend Optimization**: Vite for fast builds and HMR

## Edge Cases Handled

- ✅ Empty or invalid city names
- ✅ City not found in API
- ✅ Network timeouts
- ✅ API rate limiting
- ✅ Invalid API responses
- ✅ Cache expiration
- ✅ Missing environment variables
- ✅ CORS issues
- ✅ Multiple city name formats (spaces, hyphens, case variations)

## Running in Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

Or serve the `dist` folder with any static file server.

## Development

### Backend
- Uses `nodemon` for auto-reload during development
- Logs API errors and cache statistics

### Frontend
- Vite HMR for instant updates
- TypeScript type checking
- Source maps for debugging

## License

MIT

## Attribution

This project uses data from the [World Air Quality Index Project](https://aqicn.org/). All air quality data attributions are included in the API response and displayed in the UI.

## Contributing

This is a coding challenge submission. For questions or issues, please refer to the submission guidelines.


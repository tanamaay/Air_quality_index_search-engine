import dotenv from 'dotenv';

dotenv.config();

const config = {
  port: Number(process.env.PORT) || 5000,
  aqicn: {
    token: process.env.AQICN_TOKEN || '',
    baseUrl: process.env.AQICN_BASE_URL || 'https://api.waqi.info/feed'
  },
  cache: {
    ttlMs: Number(process.env.CACHE_TTL_MS) || 5 * 60 * 1000,
    maxEntries: Number(process.env.CACHE_MAX_ENTRIES) || 50
  }
};

export default config;


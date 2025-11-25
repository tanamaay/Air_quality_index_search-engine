import { LRUCache } from 'lru-cache';
import config from '../config.js';

const cache = new LRUCache({
  max: config.cache.maxEntries,
  ttl: config.cache.ttlMs,
  allowStale: false
});

const normalizeKey = (city) => city.trim().toLowerCase();

const aqiCache = {
  get(city) {
    return cache.get(normalizeKey(city));
  },
  set(city, payload) {
    cache.set(normalizeKey(city), payload);
  },
  stats() {
    return {
      size: cache.size,
      max: cache.max
    };
  }
};

export default aqiCache;


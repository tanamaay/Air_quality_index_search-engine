import { Router } from 'express';
import { getAirQualityForCity } from '../services/airQualityService.js';

const router = Router();

router.get('/', async (req, res, next) => {
  const { city } = req.query;
  if (!city || typeof city !== 'string' || !city.trim()) {
    return res.status(400).json({ error: 'Query parameter "city" is required.' });
  }

  try {
    const payload = await getAirQualityForCity(city);
    return res.json({
      city: payload.city,
      aqi: payload.aqi,
      category: payload.category,
      dominantPollutant: payload.dominantPollutant,
      pollutants: payload.pollutants,
      weather: payload.weather,
      time: payload.time,
      attributions: payload.attributions,
      meta: payload.meta
    });
  } catch (error) {
    next(error);
  }
});

export default router;


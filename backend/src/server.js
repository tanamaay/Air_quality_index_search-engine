import app from './app.js';
import config from './config.js';

const { port } = config;

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Air Quality API listening on http://localhost:${port}`);
});


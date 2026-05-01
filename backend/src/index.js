const express = require('express');
const cors = require('cors');
const config = require('./config/config');
const routes = require('./routes');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors(config.cors));
app.use(express.json());
app.use(logger);

app.get('/api', (req, res) => {
  res.json({ message: 'API Asadero El Buen Sabor', status: 'ok' });
});

app.use('/api', routes);

app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`Servidor corriendo en puerto ${config.port}`);
});
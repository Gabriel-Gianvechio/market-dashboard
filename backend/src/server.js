require('dotenv').config();
const express = require('express');
const routes = require('./routes');
const healthCheck = require('./controllers/healthController');
const dataScheduler = require('./services/dataScheduler');

const app = express();

app.use(express.json());
app.use(routes);
app.get('/health', healthCheck.get);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  dataScheduler.start();
});

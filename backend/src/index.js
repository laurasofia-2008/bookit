require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./db');
const seed = require('./seed');

const app = express();
app.use(cors());
app.use(express.json());

// rutas
app.use('/services', require('./routes/services'));
app.use('/appointments', require('./routes/appointments'));

// healthcheck
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// iniciar
async function start() {
  try {
    await sequelize.sync();
    await seed();
    app.listen(3000, () => console.log('Backend running'));
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

start();
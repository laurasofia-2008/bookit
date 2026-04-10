const express = require('express');
const router = express.Router();
const Service = require('../models/Service');

router.get('/', async (req, res) => {
  const services = await Service.findAll();
  res.json(services);
});

module.exports = router;
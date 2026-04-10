const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const Service = require('../models/Service');

// GET
router.get('/', async (req, res) => {
  const { status } = req.query;
  const where = status ? { status } : {};
  const data = await Appointment.findAll({ where, include: Service });
  res.json(data);
});

// POST
router.post('/', async (req, res) => {
  const { clientName, clientEmail, date, time, serviceId } = req.body;

  if (!clientName || !clientEmail || !date || !time || !serviceId) {
    return res.status(400).json({ error: 'Campos requeridos' });
  }

  const appointment = await Appointment.create({
    clientName,
    clientEmail,
    date,
    time,
    ServiceId: serviceId
  });

  res.json(appointment);
});

// PATCH STATUS
router.patch('/:id/status', async (req, res) => {
  const { status } = req.body;
  const appt = await Appointment.findByPk(req.params.id);

  if (!appt) return res.status(404).json({ error: 'No encontrado' });

  if (appt.status === 'CANCELLED' && status === 'DONE') {
    return res.status(400).json({ error: 'No permitido' });
  }

  if (appt.status === 'DONE' && status === 'CANCELLED') {
    return res.status(400).json({ error: 'No permitido' });
  }

  appt.status = status;
  await appt.save();

  res.json(appt);
});

// DELETE
router.delete('/:id', async (req, res) => {
  await Appointment.destroy({ where: { id: req.params.id } });
  res.json({ message: 'Eliminado' });
});

module.exports = router;
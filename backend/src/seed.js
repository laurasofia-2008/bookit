const Service = require('./models/Service');

async function seed() {
  const count = await Service.count();
  if (count === 0) {
    await Service.bulkCreate([
      { name: 'Corte de cabello', description: 'Corte básico', duration: 30 },
      { name: 'Asesoría académica', description: 'Consultoría', duration: 60 },
      { name: 'Consulta técnica', description: 'Soporte IT', duration: 45 },
      { name: 'Tutoría', description: 'Clases personalizadas', duration: 90 }
    ]);
  }
}

module.exports = seed;
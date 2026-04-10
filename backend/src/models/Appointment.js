const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const Service = require('./Service');

const Appointment = sequelize.define('Appointment', {
  clientName: { type: DataTypes.STRING, allowNull: false },
  clientEmail: { type: DataTypes.STRING, allowNull: false },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  time: { type: DataTypes.STRING, allowNull: false },
  status: {
    type: DataTypes.ENUM('PENDING', 'DONE', 'CANCELLED'),
    defaultValue: 'PENDING'
  }
});

Appointment.belongsTo(Service, { foreignKey: { allowNull: false } });

module.exports = Appointment;
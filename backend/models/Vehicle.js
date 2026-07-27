const mongoose = require('mongoose');

const vehicleSchema = mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true }, // Car, Bike, Van, etc.
  model: { type: String, required: true },
  year: { type: Number, required: true },
  pricePerDay: { type: Number, required: true },
  features: [{ type: String }],
  images: [{ type: String }],
  availableCount: { type: Number, default: 1 },
  isAvailable: { type: Boolean, default: true },
}, {
  timestamps: true
});

const Vehicle = mongoose.model('Vehicle', vehicleSchema);
module.exports = Vehicle;

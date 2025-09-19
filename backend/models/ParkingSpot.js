const mongoose = require('mongoose');

const ParkingSpotSchema = new mongoose.Schema({
  spotNumber: { type: Number, required: true, unique: true },
  isBooked: { type: Boolean, default: false },
  bookedBy: { type: String, default: null },
  bookedAt: { type: Date, default: null }
});

module.exports = mongoose.model('ParkingSpot', ParkingSpotSchema);

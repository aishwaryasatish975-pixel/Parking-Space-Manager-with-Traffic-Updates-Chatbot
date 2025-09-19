const ParkingSpot = require('../models/ParkingSpot');

// Get all spots (no changes needed here)
const getSpots = async (req, res) => {
  try {
    const spots = await ParkingSpot.find();
    res.json(spots);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Book a spot - NOW ACCEPTS A USERNAME
const bookSpot = async (req, res) => {
  try {
    const { userName } = req.body; // ✅ Get user's name from request
    if (!userName) {
      return res.status(400).json({ message: 'User name is required' });
    }

    const spot = await ParkingSpot.findById(req.params.id);
    if (!spot || spot.isBooked) {
      return res.status(400).json({ message: 'Spot is not available' });
    }

    spot.isBooked = true;
    spot.bookedBy = userName;
    spot.bookedAt = new Date(); // ✅ Set the current time as the booking time
    await spot.save();

    res.json({ message: 'Spot booked successfully', spot });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Free a spot - NOW CALCULATES A BILL
const freeSpot = async (req, res) => {
  try {
    const spot = await ParkingSpot.findById(req.params.id);
    if (!spot || !spot.isBooked) {
      return res.status(400).json({ message: 'Spot is already free' });
    }

    // ✅ BILLING CALCULATION
    const bookedTime = new Date(spot.bookedAt);
    const currentTime = new Date();
    const durationMs = currentTime - bookedTime; // Duration in milliseconds
    const durationHours = durationMs / (1000 * 60 * 60); // Convert to hours

    const ratePerHour = 10; // ₹10 per hour
    // Ensure a minimum charge even for short durations, round up to 2 decimal places
    const totalCost = Math.max(ratePerHour * durationHours, 0.50).toFixed(2);

    const bill = {
      spotNumber: spot.spotNumber,
      bookedBy: spot.bookedBy,
      bookedAt: spot.bookedAt,
      freedAt: currentTime,
      durationHours: durationHours.toFixed(2),
      totalCost: totalCost,
    };

    // Reset the spot details
    spot.isBooked = false;
    spot.bookedBy = null;
    spot.bookedAt = null;
    await spot.save();

    // ✅ Return the generated bill in the response
    res.json({ message: 'Spot freed successfully', bill });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getSpots, bookSpot, freeSpot };

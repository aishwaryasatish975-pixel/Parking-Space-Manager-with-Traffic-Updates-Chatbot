// controllers/chatbotController.js

const ParkingSpot = require('../models/ParkingSpot');

const trafficData = {
  mall: "Heavy traffic near City Mall.",
  station: "Moderate traffic near Central Station.",
  airport: "Light traffic near Airport Road."
};

const getTrafficUpdate = async (req, res) => {
  try {
    const { query } = req.body;

    if (!query || typeof query !== "string") {
      return res.json({
        reply: "Please provide a valid query."
      });
    }

    const key = query.toLowerCase();

    let response = "";

    // Charges
    if (
      key.includes("price") ||
      key.includes("charge") ||
      key.includes("charges") ||
      key.includes("cost") ||
      key.includes("fee")
    ) {
      response = "Parking charges are ₹20 per hour.";
      }

  // Available slots
    else if (
      key.includes("available") ||
      key.includes("availability")
)     {
        const availableSlots = await ParkingSpot.countDocuments({
        isBooked: false
      });

      response = `There are currently ${availableSlots} parking slots available.`;
    }

    // Occupied slots
    else if (
      key.includes("booked") ||
      key.includes("occupied")
    ) {
      const bookedSlots = await ParkingSpot.countDocuments({
        isBooked: true
      });

      response = `There are currently ${bookedSlots} occupied parking slots.`;
    }

    // Total slots
    else if (
      key.includes("total") ||
      key.includes("capacity")
    ) {
      const totalSlots = await ParkingSpot.countDocuments();

      response = `The parking facility contains ${totalSlots} total parking slots.`;
    }

    // Specific slot check
    else if (key.includes("spot")) {

      const match = key.match(/\d+/);

      if (match) {
        const spotNumber = parseInt(match[0]);

        const spot = await ParkingSpot.findOne({
          spotNumber
        });

        if (spot) {
          response = spot.isBooked
            ? `Spot ${spotNumber} is currently booked.`
            : `Spot ${spotNumber} is currently available.`;
        } else {
          response = `Spot ${spotNumber} does not exist.`;
        }
      } else {
        response =
          "Please specify a spot number. Example: Is spot 5 available?";
      }
    }

    // Traffic updates
    else if (key.includes("traffic")) {

      let found = false;

      for (const place in trafficData) {
        if (key.includes(place)) {
          response = trafficData[place];
          found = true;
          break;
        }
      }

      if (!found) {
        response =
          "Traffic is moderate. Please specify a location such as mall, station, or airport.";
      }
    }

    // Booking information
    else if (
      key.includes("book") ||
      key.includes("reserve")
    ) {
      response =
        "To book a parking spot, select an available spot from the dashboard and confirm your booking.";
    }

    // Cancellation information
    else if (key.includes("cancel")) {
      response =
        "You can cancel your booking from the bookings section.";
    }

    // Charges
    else if (
      key.includes("price") ||
      key.includes("charge") ||
      key.includes("fee")
    ) {
      response =
        "Parking charges are ₹20 per hour.";
    }

    // Help
    else if (key.includes("help")) {
      response =
        "You can ask about available slots, booked slots, parking capacity, spot status, booking, cancellation, charges, and traffic updates.";
    }

    // Greeting
    else if (
      key.includes("hi") ||
      key.includes("hello") ||
      key.includes("hey")
    ) {
      response =
        "Hello! I am your Parking Assistant. How can I help you today?";
    }

    // Default
    else {
      response =
        "Sorry, I didn't understand your request. Type 'help' to see available commands.";
    }

    return res.json({ reply: response });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      reply: "An error occurred while processing your request."
    });
  }
};

module.exports = { getTrafficUpdate };
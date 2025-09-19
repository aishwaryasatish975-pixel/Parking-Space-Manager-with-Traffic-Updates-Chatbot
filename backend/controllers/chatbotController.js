// controllers/chatbotController.js

const trafficData = {
  "mall": "Heavy traffic near City Mall.",
  "station": "Moderate traffic near Central Station.",
  "airport": "Light traffic near Airport road."
};

const getTrafficUpdate = (req, res) => {
  const { query } = req.body;

  // ✅ Add this check to prevent a crash
  if (!query || typeof query !== 'string') {
    return res.json({ reply: "Please provide a valid query." });
  }

  const key = query.toLowerCase();

  let response = "Sorry, I don't have traffic info for that location.";
  for (let place in trafficData) {
    if (key.includes(place)) {
      response = trafficData[place];
      break; // Exit the loop once a match is found
    }
  }

  res.json({ reply: response });
};

module.exports = { getTrafficUpdate };
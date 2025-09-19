require('dotenv').config(); 
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const ParkingSpot = require("./models/ParkingSpot"); // ✅ Import the model

// ✅ Import your route files
const parkingRoutes = require('./routes/parking');
const chatbotRoutes = require('./routes/chatbot');

const app = express();
app.use(express.json());

// ✅ Add this more specific configuration instead:
const corsOptions = {
  origin: 'http://localhost:3000',
  optionsSuccessStatus: 200 
};
app.use(cors(corsOptions));

// ✅ Connect to MongoDB
const dbName = "parkingDB";
mongoose.connect(`${process.env.MONGO_URI}parkingDB`, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', () => {
  console.log(`Successfully connected to MongoDB database: ${dbName}`);
});


// ✅ Use the imported routers with a base path
app.use('/api/parking', parkingRoutes);
app.use('/api/chatbot', chatbotRoutes);


// ✅ Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

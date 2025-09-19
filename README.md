Smart Parking Space Manager
This is a full-stack web application for real-time parking management and automated billing.

Project Structure
This project is a monorepo containing two main parts:

/frontend: The React.js client application built with Material-UI.

/backend: The Node.js/Express.js server and RESTful API.

Prerequisites
Node.js and npm

MongoDB

How to Run the Project
You will need to run two separate terminal instances simultaneously.

1. Running the Backend Server
# Navigate to the backend folder
cd backend

# Install dependencies
npm install

# Create a .env file in the backend folder with your MONGO_URI
# Example: MONGO_URI=mongodb://localhost:27017/

# Start the server (runs on http://localhost:5000)
npm start

2. Running the Frontend Application
# (In a new terminal) Navigate to the frontend folder
cd frontend

# Install dependencies
npm install

# Start the React app (runs on http://localhost:3000)
npm start

Once both are running, open http://localhost:3000 in your browser.
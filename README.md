# Parking Space Manager with Traffic Updates Chatbot

## Overview

Parking Space Manager with Traffic Updates Chatbot is a full-stack web application designed to simplify parking management by providing parking slot booking, real-time parking availability, traffic updates, and chatbot assistance. The system helps users find and reserve parking spaces efficiently while allowing administrators to manage parking resources effectively.

---

## Features

### Parking Management

* View available parking slots
* Book parking spaces
* Cancel bookings
* Track occupied and available slots
* Real-time parking status updates

### Traffic Updates Chatbot

* Provides traffic information for selected locations
* Answers parking-related queries
* Displays real-time parking availability
* Shows parking capacity information
* Provides booking and cancellation guidance
* Displays parking charges and support information

### User-Friendly Interface

* Simple and responsive design
* Easy navigation
* Fast and interactive user experience

---

## Tech Stack

### Frontend

* React.js
* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Additional Tools

* Git
* GitHub

---

## Project Structure

```text
Parking-Space-Manager-with-Traffic-Updates-Chatbot
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── public
│   ├── src
│   └── package.json
│
└── README.md
```

---

## Database Schema

### ParkingSpot

| Field      | Type    | Description                |
| ---------- | ------- | -------------------------- |
| spotNumber | Number  | Unique parking slot number |
| isBooked   | Boolean | Booking status             |
| bookedBy   | String  | User who booked the slot   |
| bookedAt   | Date    | Booking timestamp          |

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/Parking-Space-Manager-with-Traffic-Updates-Chatbot.git
```

### Navigate to Backend

```bash
cd backend
```

### Install Backend Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### Start Backend Server

```bash
npm start
```

### Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

---

## Sample Chatbot Queries

* How many parking slots are available?
* How many slots are occupied?
* What is the parking capacity?
* Is spot 5 available?
* What are the parking charges?
* How do I book a parking spot?
* How do I cancel a booking?
* Traffic near mall
* Traffic near station
* Traffic near airport
* Help

---

## Future Enhancements

* User authentication and authorization
* Online payment integration
* Google Maps integration
* Real-time traffic APIs
* Email and SMS notifications
* AI-powered chatbot using Natural Language Processing
* Parking analytics dashboard
* Mobile application support

---

## Learning Outcomes

This project helped in understanding:

* Full Stack Web Development
* RESTful API Development
* MongoDB Database Management
* Mongoose ODM
* Frontend and Backend Integration
* Git and GitHub Version Control
* Real-Time Data Retrieval
* Chatbot Development

---

## Author

Aishwarya Satish

---

## License

This project is developed for academic and learning purposes.

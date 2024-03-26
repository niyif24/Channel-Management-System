const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser"); // For Form Posts
const dotenv = require("dotenv");
const db = require("./config/db");

// server setup
const app = express();

dotenv.config();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

const corsOptions = {
  origin: ["http://localhost:3000", "https://team-29-project.vercel.app"],
  credential: true,
  optionSuccessStatus: 200, // return status for success
};
app.use(cors(corsOptions));

// Set up Socket.io server (imported from webSocket.js)
const socketModule = require('./config/webSocket.js');
// Create an HTTP server， bind app to server
const http = require('http').Server(app);

// Initialize Socket.IO
socketModule.initializeSocket(http);

const testsRoutes = require("./routes/tests");
const bookingsRoutes = require("./routes/bookings");
const reservationRoutes = require("./routes/reservations");
const roomRoutes = require("./routes/rooms");
const guestsRoutes = require("./routes/guests");
const dashboardRoutes = require("./routes/dashboard");

// All APIs will receive the socket module
app.use((req, res, next) => {
  req.socketModule = socketModule; // Pass socket module to the controllers (whichever needs it)
  next();
});
app.use("/api/tests", testsRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/bookings", bookingsRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/guests", guestsRoutes);
app.use("/api/dashboard", dashboardRoutes);

// Connect to the database
db.connect((err) => {
  if (err) {
    console.error("Error connecting to database: " + err.message);
    return;
  }
  console.log("Connected to the database");
});

// Listen for requests
http.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser"); // For Form Posts
const rooms = require("./routes/rooms");
const dotenv = require("dotenv");
const db = require("./config/db");

// endpoints

const reservationRoutes =  require("./routes/reservations.js");
const roomRoutes = require("./routes/rooms.js");

// server setup
const app = express();

dotenv.config();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

const corsOptions = {
  origin: "*",
  credential: true,
  optionSuccessStatus: 200, // return status for success
};
app.use(cors(corsOptions));

const tests = require("./routes/tests");
const bookings = require("./routes/bookings");
app.use("/api/tests", tests);
app.use('/api/reservations', reservationRoutes);
app.use('/api/rooms', roomRoutes);
app.use("/api/bookings", bookings);
app.use("/api/rooms", rooms);

// Connect to the database
db.connect((err) => {
  if (err) {
    console.error("Error connecting to database: " + err.message);
    return;
  }
  console.log("Connected to the database");
});

// Listen for requests
app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
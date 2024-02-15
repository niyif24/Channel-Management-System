const express = require("express");
const router = express.Router();

// require controllers
const { getAllBookings, createBooking } = require("../controllers/bookings");

// Select all bookings for display
router.route("/").get(getAllBookings);

// Create a new booking after adding rooms
// Add rooms for an existing booking
router.route("/create").post(createBooking);

module.exports = router;

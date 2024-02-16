const express = require("express");
const router = express.Router();

// require controllers
const { getAllBookings, createBooking, editBooking } = require("../controllers/bookings");

// Select all bookings for display
router.route("/").get(getAllBookings);

// Create a new booking after adding rooms
router.route("/create").post(createBooking);

// Edit an existing booking based on booking ID
router.route("/edit").put(editBooking);

module.exports = router;

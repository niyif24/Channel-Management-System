const express = require("express");
const router = express.Router();

// require controllers
const { getAllBookings, createBooking, editBooking, deleteBooking, filterRooms } = require("../controllers/bookings");

// Select all bookings for display
router.route("/").get(getAllBookings);

// Create a new booking after adding rooms
router.route("/create").post(createBooking);

// Edit an existing booking based on booking ID
router.route("/edit").put(editBooking);

// Delete an existing booking based on booking ID (with all reservations)
router.route("/delete/:id").delete(deleteBooking);

// Filter out available rooms based on room type date range
router.route("/filterRooms").post(filterRooms);

module.exports = router;

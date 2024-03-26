const express = require("express");
const router = express.Router()
const socketModule = require('../config/webSocket.js');

// require controllers
const {
  getAllBookings,
  createBooking,
  editBooking,
  deleteBooking,
  filterRooms,
  getBookingDetails,
  processBookingRequest,
  getAvailableRooms,
} = require("../controllers/bookings");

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

// Select booking details (and associated reservations) for a specific booking id (for auto-input when editing).
router.route("/bookingDetails/:id").get(getBookingDetails);

// Process a booking request (create a booking and reservations)
router.route("/processBooking").post(processBookingRequest);

// Get number of available rooms for a specific room type on a specific date
router.route("/availableRooms/:roomTypeId/:date").get(getAvailableRooms);

module.exports = router;

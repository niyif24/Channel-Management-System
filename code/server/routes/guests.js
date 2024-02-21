const express = require("express");
const router = express.Router();

// Require controllers
const { getAllGuests } = require("../controllers/guests");

// Select all bookings for display
router.route("/").get(getAllGuests);

module.exports = router;
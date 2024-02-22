const express = require("express");
const router = express.Router();

// Require controllers
const { getAllGuests , createGuest } = require("../controllers/guests");

// Select all bookings for display
router.route("/").get(getAllGuests);

router.route("/create").post(createGuest);

module.exports = router;
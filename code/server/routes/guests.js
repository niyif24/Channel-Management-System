const express = require("express");
const router = express.Router();

// Require controllers
const { getAllGuests , createNewGuest } = require("../controllers/guests");

// Select all bookings for display
router.route("/").get(getAllGuests);

router.route("/create").post(createNewGuest);

module.exports = router;
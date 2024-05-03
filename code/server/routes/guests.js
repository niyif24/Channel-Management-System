const express = require("express");
const router = express.Router();

// Require controllers
const { getAllGuests , getGuest, createGuest , editGuest , deleteGuest } = require("../controllers/guests");

// Select all bookings for display
router.route("/").get(getAllGuests);

// Select a specific guest
router.route("/:id").get(getGuest);

router.route("/create").post(createGuest);

router.route("/edit").put(editGuest);

router.route("/delete/:id").delete(deleteGuest);

module.exports = router;
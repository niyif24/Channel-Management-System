const express = require('express')

// require controllers
const { reservationDateRoom, reservationRoom, bookingDetails} = require('../controllers/reservations.js');
const {reservationAll} = require("../controllers/reservations");

const router = express.Router()

// routes

// select all reservations
router.get('/', reservationAll);

// select all reservations for a specific room id
router.get('/:id', reservationRoom);

// select all reservations for a specific room id and date (for calendar)
// TO BE LOOKED AT HOW TO PARSE MULTIPLE URL PARAMS
router.get('/:id/:date', reservationDateRoom);

module.exports = router;

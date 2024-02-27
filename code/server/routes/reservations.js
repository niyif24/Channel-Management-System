const express = require('express')

// require controllers
const { reservationDateRoom, reservationRoom, bookingDetails} = require('../controllers/reservations.js');

const router = express.Router()

// routes

// select all reservations for a specific room id
router.get('/:id', reservationRoom);

// select all reservations for a specific room id and date (for calendar)
// TO BE LOOKED AT HOW TO PARSE MULTIPLE URL PARAMS
router.get('/:id/:date', reservationDateRoom);

// Select booking details (and associated reservations) for a specific booking id (for auto-input when editing).
router.get('/bookingDetails/:id', bookingDetails);

module.exports = router;

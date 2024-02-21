const express = require('express')

// require controllers
const {deleteReservation, editReservation, reservationDateRoom, reservationRoom} = require('../controllers/reservations.js');

const router = express.Router()

// routes

// select all reservations for a specific room id
router.get('/:id', reservationRoom);

// select all reservations for a specific room id and date (for calendar)
// TO BE LOOKED AT HOW TO PARSE MULTIPLE URL PARAMS
router.get('/:id/:date', reservationDateRoom);

// edit reservation based on reservation id
router.put('/:id', editReservation);

// delete reservation based on reservation id
router.delete('/:id', deleteReservation);


module.exports = router;

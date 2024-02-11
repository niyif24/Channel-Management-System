const express = require('express')
const router = express.Router()

// require controllers
const { getAllBookings } = require('../controllers/bookings')

// set route
router.route('/').get(getAllBookings)

module.exports = router

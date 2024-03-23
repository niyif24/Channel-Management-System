const express = require("express");
const router = express.Router();


const {
    occupancyRate,
    numberOfBookings,
    amountOfRevenue,
    getTopBookings,
    sourceOfRevenue
} = require("../controllers/dashboard")
;

// GET methods to get occupancy rate
router.route("/occupancy").get(occupancyRate);

// GET methods to get number of bookings
router.route("/bookings").get(numberOfBookings);

// GET methods to get the amount of revenue
router.route("/revenue").get(amountOfRevenue);

// GET methods to get the top 5 bookings for a month
router.route("/top5/:month").get(getTopBookings);

// GET method to return all sources’ total revenue for a specific month
router.route("/sourcerevenue/:month").get(sourceOfRevenue);


module.exports = router;
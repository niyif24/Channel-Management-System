const express = require("express");
const router = express.Router();


const {
    occupancyRate,
    numberOfBookings,
    amountOfRevenue,
    getTopBookings,
} = require("../controllers/dashboard")
;

// GET methods to get occupancy rate
router.route("/occupancy").get(occupancyRate);

// GET methods to get number of bookings
router.route("/bookings").get(numberOfBookings);

// GET methods to get the amount of revenue
router.route("/revenue/:month").get(amountOfRevenue);

// GET methods to ge the top 5 bookings for a month
router.route("/top5/:month").get(getTopBookings);


module.exports = router;
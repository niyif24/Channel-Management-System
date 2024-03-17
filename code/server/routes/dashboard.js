const express = require("express");
const router = express.Router();


const {
    occupancyRate,
    numberOfBookings,
    amountOfRevenue,

} = require("../controllers/dashboard")
;

// GET methods to get occupancy rate
router.route("/occupancy").get(occupancyRate);

// GET methods to get number of bookings
router.route("/bookings").get(numberOfBookings);

// GET methods to get the amount of revenue
router.route("/revenue").get(amountOfRevenue);



module.exports = router;
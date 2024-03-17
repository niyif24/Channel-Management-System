const db = require("../config/db");
const getCurrentDateTime = require("../lib/currentDateTime");

// TODO - Calculate totals for current month, previous month, last 6 months

// calculates occupancy rate for each month for the last 6 months
const occupancyRate = async (req, res) => {

    };

// calculates the number of bookings for each month for the last 6 months and percentage change
// TODO - Calculate percentage change from each month
const numberOfBookings = async (req, res) => {
    const currentDate = new Date();
    const sixMonthsAgo = new Date();

    // Calculates that date 6 months ago from current date and sets 'sixMonthsAgo' to that value
    sixMonthsAgo.setMonth(currentDate.getMonth() - 6);

    // query to get the bookings for the last 6 months and grouping the results by month and formatting the date as 'YYYY-MM'
     const query = "SELECT DATE_FORMAT(date_booking_made, '%Y-%m') AS month, COUNT(*) AS num_bookings FROM booking WHERE date_booking_made >= ? GROUP BY month";

  // execute the query
   await db.query(query, [sixMonthsAgo], (err, result) => {
       if (err) {
           res.status(500).json({ message: err.message });
           return;
       }

       // check if results contain data
       if (result.length === 0) {
           res.status(404).json({ message: "No bookings found for the last 6 months" });
           return;
       }

       res.status(200).json(result)
   });
};

// calculates the amount of revenue for each month for the last 6 months
const amountOfRevenue = async (req, res) => {

}

module.exports = {
    occupancyRate,
    numberOfBookings,
    amountOfRevenue,
};
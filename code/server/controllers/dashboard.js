const db = require("../config/db");
const getCurrentDateTime = require("../lib/currentDateTime");

// TODO - Calculate totals for current month, previous month, last 6 months

// calculates occupancy rate for each month for the last 6 months
const occupancyRate = async (req, res) => {

    };

// calculates the number of bookings for each month for the last 6 months and percentage change
const numberOfBookings = async (req, res) => {
    const currentDate = new Date();
    const sixMonthsAgo = new Date();

    // calculates that date 6 months ago from current date and sets 'sixMonthsAgo' to that value
    sixMonthsAgo.setMonth(currentDate.getMonth() - 6);

    // query to get the bookings for the last 6 months and grouping the results by month and number of bookings in that month
     const query = "SELECT DATE_FORMAT(date_booking_made, '%Y-%m') AS month, COUNT(*) AS num_bookings FROM booking WHERE date_booking_made >= ? GROUP BY month";

  // execute the query
   await db.query(query, [sixMonthsAgo], (err, result) => {
       if (err) {
           // returns error message received from DBMS
           res.status(500).json({ message: err.message });
           return;
       }

       // check if results contain data
       if (result.length === 0) {
           res.status(404).json({ message: "No bookings found for the last 6 months" });
           return;
       }
        // calculate percentage change for each month compared to the previous month
        const bookingsWithPercentage = result.map((monthData, index) => {
            const previousMonthBookings = index > 0 ? result[index-1].num_bookings : 0;
            const percentageChange = ((monthData.num_bookings - previousMonthBookings) / previousMonthBookings) * 100;

            // return a new array with the results of the calculation above for each element of the original array
            return { month: monthData.month, num_bookings: monthData.num_bookings, percentage_change: percentageChange };
        });

       res.status(200).json(bookingsWithPercentage)
   });
};

// calculates the amount of revenue for each month for the last 6 months
const amountOfRevenue = async (req, res) => {

    const currentDate = new Date();
    const sixMonthsAgo = new Date();

    // calculates that date 6 months ago from current date and sets 'sixMonthsAgo' to that value
    sixMonthsAgo.setMonth(currentDate.getMonth() - 6);

    // query to get the revenue for the last 6 months of bookings and grouping the results by month and amount of revenue for that month
     const query = "SELECT DATE_FORMAT(date_booking_made, '%Y-%m') AS month, SUM(total_price) AS month_revenue FROM booking WHERE date_booking_made >= ? GROUP BY month";

     await db.query(query, [sixMonthsAgo], (err, result) => {

         if (err) {
             // returns error message received from DBMS
           res.status(500).json({ message: err.message });
           return;
         }

         // check if results contain data
         if (result.length === 0) {
           res.status(404).json({ message: "No bookings found for the last 6 months" });
           return;
        }

         // calculate percentage change for each month compared to the previous month
         const revenuePercentageChange = result.map((revenueMonth, index) => {
            const previousRevenueMonth = index > 0 ? result[index-1].month_revenue : 0;
            const percentageChange = ((revenueMonth.month_revenue - previousRevenueMonth) / previousRevenueMonth) * 100;

            // return a new array with the results of the calculation above for each element of the original array
            return {month: revenueMonth.month, revenue: revenueMonth.month_revenue, percentage_change: percentageChange};
         });

         res.status(200).json(revenuePercentageChange);
     });

}

module.exports = {
    occupancyRate,
    numberOfBookings,
    amountOfRevenue,
};
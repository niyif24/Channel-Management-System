const db = require("../config/db");
const getCurrentDateTime = require("../lib/currentDateTime");

// calculates occupancy rate for each month for the last 6 months across all hotels the company manages
const occupancyRate = async (req, res) => {
  try {
    let amountOfRooms; // Stores the amount of rooms managed by the hotel company

    const currentDate = new Date();
    const sixMonthsAgo = new Date();

    // calculates that date 6 months ago from current date and sets 'sixMonthsAgo' to that value
    sixMonthsAgo.setMonth(currentDate.getMonth() - 6);

    // query to get total numbers of rooms managed by the hotel across all hotels they own
    const query1 = "SELECT SUM(quantity_rooms) as room_quantity FROM hotel";

    // query to get number of rooms booked for the last 6 months grouping the results by month and number of rooms booked in that month
    const query2 =
      "SELECT DATE_FORMAT(date_booking_made, '%Y-%c') AS month, SUM(total_rooms_booked) AS rooms_booked FROM booking WHERE date_booking_made >= ? GROUP BY month";

    await db.query(query1, (err, result) => {
      if (err) {
        // returns error message received from DBMS
        res.status(500).json({ message: err.message });
        return;
      }

      amountOfRooms = result[0].room_quantity;
    });

    await db.query(query2, [sixMonthsAgo], (err, result) => {
      if (err) {
        // returns error message received from DBMS
        res.status(500).json({ message: err.message });
        return;
      }

      // check if results contain data
      if (result.length === 0) {
        res
          .status(404)
          .json({ message: "No bookings found for the last 6 months" });
        return;
      }

      // Sort the result array in ascending order based on the month
      result.sort((a, b) => {
        const dateA = new Date(a.month);
        const dateB = new Date(b.month);
        return dateA - dateB;
      });

      // Calculates the occupancy rate for each month
      const occupancyPercent = result.map((roomsBookedMonth) => {
        // return a new array with the results of the calculation for each element of the original array
        return {
          month: roomsBookedMonth.month,
          occupancyRate: (roomsBookedMonth.rooms_booked / amountOfRooms) * 100,
        };
      });

      // Calculate the percentage of occupancy rate from month to month
      const occupancyPercentageChange = occupancyPercent.map(
        (occupancyMonth, index) => {
          const previousMonthOccupancyRate =
            index > 0 ? occupancyPercent[index - 1].occupancyRate : 0;
          const percentageChange =
            ((occupancyMonth.occupancyRate - previousMonthOccupancyRate) /
              previousMonthOccupancyRate) *
            100;

          // return a new array with the results of the calculation above for each element of the original array (occupancyPercent)
          return {
            month: occupancyMonth.month,
            occupancyRate: occupancyMonth.occupancyRate.toFixed(2),
            percentageChange: percentageChange.toFixed(2),
          };
        }
      );

      res.status(200).json(occupancyPercentageChange);
    });
  } catch (error) {
    res.status(500).json({
      message: "An error occurred",
      error: error.message,
    });
  }
};

// calculates the number of bookings for each month for the last 6 months and percentage change
const numberOfBookings = async (req, res) => {
  try {
    const currentDate = new Date();
    const sixMonthsAgo = new Date();

    // calculates that date 6 months ago from current date and sets 'sixMonthsAgo' to that value
    sixMonthsAgo.setMonth(currentDate.getMonth() - 6);

    // query to get the bookings for the last 6 months and grouping the results by month and number of bookings in that month
    const query =
      "SELECT DATE_FORMAT(date_booking_made, '%Y-%c') AS month, COUNT(*) AS num_bookings FROM booking WHERE date_booking_made >= ? GROUP BY month";

    // execute the query
    await db.query(query, [sixMonthsAgo], (err, result) => {
      if (err) {
        // returns error message received from DBMS
        res.status(500).json({ message: err.message });
        return;
      }

      // check if results contain data
      if (result.length === 0) {
        res
          .status(404)
          .json({ message: "No bookings found for the last 6 months" });
        return;
      }

      // Sort the result array in ascending order based on the month
      result.sort((a, b) => {
        const dateA = new Date(a.month);
        const dateB = new Date(b.month);
        return dateA - dateB;
      });

      // calculate percentage change for each month compared to the previous month
      const bookingsWithPercentage = result.map((monthData, index) => {
        const previousMonthBookings =
          index > 0 ? result[index - 1].num_bookings : 0;
        const percentageChange =
          ((monthData.num_bookings - previousMonthBookings) /
            previousMonthBookings) *
          100;

        // return a new array with the results of the calculation above for each element of the original array (result)
        return {
          month: monthData.month,
          num_bookings: monthData.num_bookings,
          percentage_change: percentageChange.toFixed(2),
        };
      });

      res.status(200).json(bookingsWithPercentage);
    });
  } catch (error) {
    res.status(500).json({
      message: "An error occurred",
      error: error.message,
    });
  }
};

// calculates the amount of revenue for each month for the last 6 months
const amountOfRevenue = async (req, res) => {
  try {
    const currentDate = new Date();
    const sixMonthsAgo = new Date();

    // calculates that date 6 months ago from current date and sets 'sixMonthsAgo' to that value
    sixMonthsAgo.setMonth(currentDate.getMonth() - 6);

    // query to get the revenue for the last 6 months of bookings and grouping the results by month and amount of revenue for that month
    const query =
      "SELECT DATE_FORMAT(date_booking_made, '%Y-%c') AS month, SUM(total_price) AS month_revenue FROM booking WHERE date_booking_made >= ? GROUP BY month";

    await db.query(query, [sixMonthsAgo], (err, result) => {
      if (err) {
        // returns error message received from DBMS
        res.status(500).json({ message: err.message });
        return;
      }

      // check if results contain data
      if (result.length === 0) {
        res
          .status(404)
          .json({ message: "No bookings found for the last 6 months" });
        return;
      }

      // Sort the result array in ascending order based on the month
      result.sort((a, b) => {
        const dateA = new Date(a.month);
        const dateB = new Date(b.month);
        return dateA - dateB;
      });

      // calculate percentage change for each month compared to the previous month
      const revenuePercentageChange = result.map((revenueMonth, index) => {
        const previousRevenueMonth =
          index > 0 ? result[index - 1].month_revenue : 0;
        const percentageChange =
          ((revenueMonth.month_revenue - previousRevenueMonth) /
            previousRevenueMonth) *
          100;

        // return a new array with the results of the calculation above for each element of the original array (result)
        return {
          month: revenueMonth.month,
          revenue: revenueMonth.month_revenue.toFixed(2),
          percentage_change: percentageChange.toFixed(2),
        };
      });

      res.status(200).json(revenuePercentageChange);
    });
  } catch (error) {
    res.status(500).json({
      message: "An error occurred",
      error: error.message,
    });
  }
};

// gets the top 5 bookings for the specified month
const getTopBookings = async (req, res) => {
  try {
    const year = req.params.month.split("-")[0];
    const month = req.params.month.split("-")[1];

    const query =
      "SELECT g.guest_id, g.first_name, g.last_name, g.email_address, SUM(b.total_price) AS price_of_booking\n" +
      "FROM guest g\n" +
      "JOIN booking b ON g.guest_id = b.guest_id\n" +
      "WHERE MONTH(b.date_booking_made) = ? AND YEAR(b.date_booking_made) = ?\n" +
      "GROUP BY g.guest_id, g.first_name, g.last_name, g.email_address\n" +
      "ORDER BY price_of_booking DESC\n" +
      "LIMIT 5;";

    await db.query(query, [month, year], (err, result) => {
      if (err) {
        // returns error message received from DBMS
        res.status(500).json({ message: err.message });
        return;
      }

      if (result.length < 5) {
        // Message to indicate that there are less 5 bookings made that month
        const message = {
          message:
            result.length > 0
              ? `Only ${result.length} booking for this month.`
              : "No bookings for this month.",
        };
        result.push(message);

        res.status(200).json(result);
        return;
      }

      res.status(200).json(result);
    });
  } catch (error) {
    res.status(500).json({
      message: "An error occurred",
      error: error.message,
    });
  }
};

// calculates the total amount of revenue for all source on a specific month
const sourceOfRevenue = async (req, res) => {
  try {
    const year = req.params.month.split("-")[0];
    const month = req.params.month.split("-")[1];

    // Query to get the total revenue for all source channels for a specific month
    const query =
      "SELECT channel, ROUND(SUM(total_price), 2) AS total_revenue, DATE_FORMAT(date_booking_made, '%Y-%c') AS month \n" +
      "FROM booking\n" +
      "WHERE YEAR(date_booking_made) = ? AND MONTH(date_booking_made) = ? \n" +
      "GROUP BY channel;\n";

    await db.query(query, [year, month], (err, result) => {
      if (err) {
        // returns error message received from DBMS
        res.status(500).json({ message: err.message });
        return;
      }

      res.status(200).json(result);
    });
  } catch (error) {
    res.status(500).json({
      message: "An error occurred",
      error: error.message,
    });
  }
};

module.exports = {
  occupancyRate,
  numberOfBookings,
  amountOfRevenue,
  getTopBookings,
  sourceOfRevenue,
};

const db = require("../config/db");

const reservationAll = async (req, res) => {
  const sql =
      "SELECT reservation.*, guest.first_name, guest.last_name " +
      "FROM reservation INNER JOIN booking INNER JOIN guest " +
      "WHERE reservation.booking_id = booking.booking_id AND booking.guest_id = guest.guest_id";
  try {
    await db.query(sql, (err, result) => {
      if (err) {
        res.status(500).json({message: err.message});
        return;
      }

      if (result.length === 0) {
        res.status(404).json({message: "No reservations found"});
        return;
      }

      res.status(200).json(result);
    });
  } catch (err) {
    res.status(500).json({message: err.message});
  }
}
// functions
const reservationRoom = async (req, res) => {
  // SQL query to select all records with a specific ID
    const sql = "SELECT * FROM reservation WHERE reservation_id = ?";
    const id = req.params.id;

    // Query the database
    await db.query(sql, [id], (err, result) => {
      if (err) {
        // Handle error by sending error response
        res
          .status(500)
          .json({ error: "An error occurred while querying the database" });
        return;
      }

      if (result.length === 0) {
        res.status(404).json({ error: "No reservations found for this ID" });
        return;
      }

      // Handle success by sending query results as response
      res.json(result);
    });
};

// TO DO: Implement way to differentiate from checkin_date and checkout_date
const reservationDateRoom = async (req, res) => {
  // Getting the URL and storing them in variables
  const id = req.params.id;
  const date = req.params.date;

  const sql =
    "SELECT * FROM reservation WHERE room_id = ? AND checkin_date = ? OR checkout_date = ?";

  // Execute the SQL query with parameters
  await db.query(sql, [id, date, date], (err, results) => {
    if (err) {
      // Handle error by sending error response
      res
        .status(500)
        .json({ error: "An error occurred while querying the database" });
      return;
    }

    if (results.length === 0) {
      res.status(404).json({ error: "No reservations found for this date" });
      return;
    }

    // Handle success by sending query results as response
    res.json(results);
  });
};


// Request body example:
// {
//   "reservation_id": 1,
//   "checkin_date": "2022-12-01",
//   "checkout_date": "2022-12-03",
//   "room_id": 1
// }
const reservationEdit = async (req, res) => {

  try {
    const { reservation_id, checkin_date, checkout_date, room_id } = req.body;

    // Start a transaction
    await db.query("START TRANSACTION");

    try {
      // update the booking table with the new total price, total rooms booked, and notes
      const updateReservation =
        "UPDATE reservation SET checkin_date = ?, checkout_date = ?, room_id = ? WHERE reservation_id = ?";
      await db.query(updateReservation, [
        checkin_date,
        checkout_date,
        room_id,
        reservation_id
      ]);

      // Commit the transaction
      await db.query("COMMIT");

      res.status(200).json({
        message: "Edited reservation ID: " + reservation_id,
        details: {
          reservationId: reservation_id,
          roomId: room_id,
          checkinDate: checkin_date,
          checkoutDate: checkout_date,
        },
      });
    } catch (error) {
      // Rollback the transaction in case of an error
      await db.query("ROLLBACK");
      throw error; // Re-throw the error for the outer catch block
    }
  } catch (error) {
    res.status(500).json({
      message: "An error occurred",
      error: error.message,
    });
  }
}


module.exports = {
  reservationAll,
  reservationRoom,
  reservationDateRoom,
  reservationEdit,
};

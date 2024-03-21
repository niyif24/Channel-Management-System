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

module.exports = {
  reservationAll,
  reservationRoom,
  reservationDateRoom,
};

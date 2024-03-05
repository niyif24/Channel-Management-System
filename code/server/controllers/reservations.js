const db = require("../config/db");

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
  reservationRoom,
  reservationDateRoom,
};

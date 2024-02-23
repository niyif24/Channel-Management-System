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

    // Handle success by sending query results as response
    res.json(results);
  });
};

const editReservation = (req, res) => {};

const deleteReservation = async (req, res) => {
  const reservationId = req.params.id;

    // Delete the reservation from the database
    const query = 'DELETE FROM reservations WHERE id = ?';

    await db.query(query, [reservationId], (err, result) => {
        if (err) {
            console.error('Error deleting reservation:', err);
            res.status(500).json({ error: 'An error occurred while processing your request' });
            return;
        }

        if (result.affectedRows === 0) {
            res.status(404).json({ error: 'Reservation not found' });
            return;
        }

        console.log('Reservation deleted:', reservationId);
        res.status(200).json({ message: 'Reservation deleted successfully', reservationId });
    });
};

module.exports = {
  reservationRoom,
  reservationDateRoom,
  editReservation,
  deleteReservation,
};

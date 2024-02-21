const db = require("../config/db");

// TO DO - Change from callback function to async/await operations

// functions

const reservationRoom = async (req, res) => {
    const id = req.params.id;

    // SQL query to select all records with a specific ID
    const sql = "SELECT * FROM reservation WHERE reservation_id = ?"
      try {
    const id = req.params.id;

    // Query the database
    const [rows, fields] = await db.query(sql, [id]);

    // Send the response with the query result
    res.json(rows);
  } catch (error) {
    console.error('Error querying database:', error);
    res.status(500).json({ error: 'An error occurred while processing your request' });
  }

}

// TO DO: Implement way to differentiate from checkin_date and checkout_date
const reservationDateRoom = (req, res) => {

    // Getting the URL and storing them in variables
    const id = req.params.id;
    const date = req.params.date;

    const sql = "SELECT * FROM reservations WHERE id = ? AND checkin_date = ? OR checkout_date = ?"

    // Execute the SQL query with parameters
    db.query(sql, [id, date, date], (err, results) => {
        if (err) {
        // Handle error by sending error response
        res.status(500).json({ error: 'An error occurred while querying the database' });
        return;
        }

        // Handle success by sending query results as response
        res.json(results);
    });
}

const editReservation = (req, res) => {

}

const deleteReservation = (req, res) => {

}

module.exports = {
    reservationRoom,
    reservationDateRoom,
    editReservation,
    deleteReservation,
};
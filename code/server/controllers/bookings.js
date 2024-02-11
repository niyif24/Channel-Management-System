const db = require("../config/db");

// functions
const getAllBookings = (req, res) => {
    const sql = "SELECT * FROM booking";
    db.query(sql, (err, result) => {
        if (err) {
        res.status(500).json({ message: err.message });
        return;
        }
        res.status(200).json(result);
    });
}

module.exports = {
    getAllBookings,
}
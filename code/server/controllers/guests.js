const db = require("../config/db");
const getCurrentDateTime = require("../lib/currentDateTime");

// FUNCTIONS

// Get Guests
const getAllGuests = async (req, res ) => {
    // try {
    const sql = "SELECT * FROM guest"
    await db.query(sql, (err, result) => {
        if(err) {
            res.status(500).json({ message: err.message });
            return;
        }
        res.status(200).json(result);
    });
}

// Create Guest
const createGuest = async (req, res ) => {
  try {
    let { firstName, lastName, emailAddress, phoneNumber, notes } = req.body;

    // Start a transaction
    await query("START TRANSACTION");

    try {

      // INSERT GUEST
      const insertGuest =
        "INSERT INTO `guest` (first_name, last_name, email_address, phone_number, notes) VALUES (?,?,?,?,?)";
      const guestNew = await query(insertGuest, [
        first_name,
        last_name,
        email_address,
        phone_number,
        notes,
      ]);

      // Retrieve auto-incrimented id for new guest
      guestID = guestNew.guest_id;

      // Commit the transaction
      await query("COMMIT");

      res.status(200).json({
        message: "New booking created with booking ID: " + bookingId,
        details: {
          guest_id: guestID,
          first_name: firstName,
          last_name: lastName,
          email_address: emailAddress,
          phone_number: phoneNumber,
          notes: notes,
        },
      });
    } catch (error) {
      // Rollback the transaction in case of an error
      await query("ROLLBACK");
      throw error; // Re-throw the error for the outer catch block
    }
  } catch (error) {
    res.status(500).json({
      message: "An error occurred",
      error: error.message,
    });
  }
};

// Helper function to execute queries with a promise
const query = (sql, values) => {
    return new Promise((resolve, reject) => {
      db.query(sql, values, (err, result) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(result);
      });
    });
  };

module.exports = {
    getAllGuests,
    createGuest,
  };
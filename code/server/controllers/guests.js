const db = require("../config/db");
const getCurrentDateTime = require("../lib/currentDateTime");

// Contributor - Casey Cramp

// FUNCTIONS

// GET Get All Guests
const getAllGuests = async (req, res) => {
  // try {
  const sql = "SELECT * FROM guest";
  await db.query(sql, (err, result) => {
    if (err) {
      res.status(500).json({ message: err.message });
      return;
    }

    if (result.length === 0) {
      res.status(404).json({ message: "No guests found." });
      return;
    }

    res.status(200).json(result);
  });
};

// Get a specific guest
const getGuest = async (req, res) => {
  const guest_id = req.params.id;

  const sql = "SELECT * FROM guest WHERE guest_id = ?";

  try {
    await db.query(sql, [guest_id], (err, result) => {
      if (err) {
        res.status(500).json({ message: err.message });
        return;
      }

      if (result.length === 0) {
        res.status(404).json({ message: "Guest not found." });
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

// POST Create Guest
const createGuest = async (req, res) => {
  try {
    let { firstName, lastName, emailAddress, phoneNumber, notes } = req.body;

/* // input body `Create Guest`
  {
    "first_name": "FirstNameTest",
    "last_name": "LastNameTesting",
    "email_address": "email@example.com",
    "phone_number": "444-333-222",
    "notes": "This is the test guest."  
  }
*/

    // Start a transaction
    await query("START TRANSACTION");

    try {
      // INSERT GUEST
      const insertGuest =
        "INSERT INTO `guest` (first_name, last_name, email_address, phone_number, notes) VALUES (?, ?, ?, ?, ?)";
      const guestNew = await query(insertGuest, [
        firstName,
        lastName,
        emailAddress,
        phoneNumber,
        notes,
      ]);

      // Retrieve auto-incremented id for new guest (if available)
      const guestID = guestNew.insertId;

      // Commit the transaction
      await query("COMMIT");

      res.status(200).json({
        message: "New guest created with guest ID: " + guestID,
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

// PUT Edit Guest
const editGuest = async (req, res) => {
  try {
    let {
      guest_id,
      first_name,
      last_name,
      email_address,
      phone_number,
      notes,
    } = req.body;

    // Start a transaction
    await query("START TRANSACTION");

    try {
      // UPDATE guest details based on guest_id
      const updateGuest =
        "UPDATE guest SET first_name = ?, last_name = ?, email_address = ?, phone_number = ?, notes = ? WHERE guest_id = ?";
      await query(updateGuest, [
        first_name,
        last_name,
        email_address,
        phone_number,
        notes,
        guest_id,
      ]);

      // Commit the transaction
      await query("COMMIT");

      res.status(200).json({
        message: "Edited guest ID: " + guest_id,
        details: {
          guest_id: guest_id,
          first_name: first_name,
          last_name: last_name,
          email_address: email_address,
          phone_number: phone_number,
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

// DELETE
const deleteGuest = async (req, res) => {
  const guest_id = req.params.id;

  // Start a transaction
  await query("START TRANSACTION");

  try {
    // delete the booking
    const deleteGuest = "DELETE FROM guest WHERE guest_id = ?";
    await query(deleteGuest, [guest_id]);

    // Commit the transaction
    await query("COMMIT");

    res.status(200).json({
      message: "Deleted Guest ID: " + guest_id,
    });
  } catch (error) {
    // Rollback the transaction in case of an error
    await query("ROLLBACK");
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
  getGuest,
  createGuest,
  editGuest,
  deleteGuest,
};

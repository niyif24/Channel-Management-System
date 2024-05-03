const db = require("../config/db");

// Select all rooms
const getAllRooms = async (req, res) => {
  try {
    const sql = "SELECT * FROM room, room_type where room.room_type_id = room_type.room_type_id";
    await db.query(sql, (err, result) => {
      if (err) {
        res.status(500).json({ message: err.message });
        return;
      }

      if (result.length === 0) {
        res.status(404).json({ message: "No rooms found" });
        return;
      }

      res.status(200).json(result);
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getRoom = async (req, res) => {
  const room_id = req.params.id;

  try {
  const sql = "SELECT * FROM room, room_type WHERE room_id = ? AND room.room_type_id = room_type.room_type_id";

  await db.query(sql, [room_id], (err, result) => {
    if (err) {
      res.status(500).json({ message: err.message });
      return;
    }

    if (result.length === 0) {
      res.status(404).json({ message: "Room not found" });
      return;
    }

    res.status(200).json(result[0]);
  });
} catch (err) {
  res.status(500).json({ message: err.message });
};
};

// Select all room types
const getAllRoomTypes = async (req, res) => {
  const sql = "SELECT * FROM room_type";
  try {
    await db.query(sql, (err, result) => {
      if (err) {
        res.status(500).json({ message: err.message });
        return;
      }

      if (result.length === 0) {
        res.status(404).json({ message: "No room types found" });
        return;
      }

      res.status(200).json(result);
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create new room
/*
{
    "room_type_id":11,
    "hotel_id":1,
    "price_per_night":10,
    "room_status":"CLEANED",
    "floor":3
}
*/
const createRoom = async (req, res) => {
  try {
    let { room_type_id, hotel_id, price_per_night, room_status, floor } =
      req.body;

    // Start transaction
    await query("START TRANSACTION");

    try {
      //insert
      const insertRoom =
        "INSERT INTO room(room_type_id, hotel_id, price_per_night, room_status, floor) VALUES(?,?,?,?,?)";
      const roomResult = await query(insertRoom, [
        room_type_id,
        hotel_id,
        price_per_night,
        room_status,
        floor,
      ]);

      const newRoomId = roomResult.insertId;

      //Commit transaction
      await query("COMMIT");
      res.status(200).json({
        message: "New room created with room ID: " + newRoomId,
        details: {
          room_id: newRoomId,
          room_type_id: room_type_id,
          hotel_id: hotel_id,
          price_per_night: price_per_night,
          room_status: room_status,
          floor: floor,
        },
      });
    } catch (error) {
      // Rollback the transaction in case of an error
      await query("ROLLBACK");
      throw error;
    }
  } catch (error) {
    res.status(500).json({
      message: "An error occurred",
      error: error.message,
    });
  }
};

// Edit room details based on room id
const editRoom = async (req, res) => {
  try {
    let {
      room_id,
      room_type_id,
      hotel_id,
      price_per_night,
      room_status,
      floor,
    } = req.body;

    // Start transaction
    await query("START TRANSACTION");

    try {
      //update
      const updateRoom =
        "UPDATE room SET room_type_id = ?, hotel_id = ?, price_per_night = ?, room_status = ?, floor = ? WHERE room_id= ?";
      await query(updateRoom, [
        room_type_id,
        hotel_id,
        price_per_night,
        room_status,
        floor,
        room_id,
      ]);

      //Commit transaction
      await query("COMMIT");
      res.status(200).json({
        message: "Edited room ID: " + room_id,
        details: {
          room_id: room_id,
          room_type_id: room_type_id,
          hotel_id: hotel_id,
          price_per_night: price_per_night,
          room_status: room_status,
          floor: floor,
        },
      });
    } catch (error) {
      // Rollback the transaction in case of an error
      await query("ROLLBACK");
      throw error;
    }
  } catch (error) {
    res.status(500).json({
      message: "An error occurred",
      error: error.message,
    });
  }
};

// Delete room based on room id
const deleteRoom = async (req, res) => {
  const room_id = req.params.id;

  //Start transaction
  await query("START TRANSACTION");

  try {
    //Delete the room
    const deleteRoom = "DELETE FROM room WHERE room_id = ?";
    await query(deleteRoom, [room_id]);

    // Commit the transaction
    await query("COMMIT");

    res.status(200).json({
      message: "Deleted room ID: " + room_id,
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

const newRoomType = async (req, res) => {
  let { roomTypeName, bedType } = req.body;

  // Insert new room type into the database
  const sql = "INSERT INTO room_type (room_type_name, bed_type) VALUES (?, ?)";

  await db.query(sql, [roomTypeName, bedType], (err, result) => {
    if (err) {
      console.error("Error inserting room type:", err);
      res
        .status(500)
        .json({ error: "An error occurred while processing your request" });
      return;
    }

    const newRoomTypeId = result.insertId;

    res.status(201).json({
      message: "Room type ID: " + newRoomTypeId + " inserted successfully",
      details: {
        roomTypeId: newRoomTypeId,
        roomTypeName: roomTypeName,
        bedType: bedType,
      },
    });
  });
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
  getAllRooms,
  getRoom,
  getAllRoomTypes,
  createRoom,
  editRoom,
  deleteRoom,
  newRoomType,
};
const db = require("../config/db");

// functions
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

module.exports = {
  newRoomType,
};

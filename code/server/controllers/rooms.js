const db = require("../config/db");

// functions
const newRoomType = async (req, res) => {

    let { roomTypeId, roomTypeName, bedType} = req.body;

    // Insert new room type into the database
    const sql = 'INSERT INTO room (roomTypeId, roomTypeName, bedType) VALUES (?, ?, ?)';

    await db.query(sql, [roomTypeId,roomTypeName, bedType], (err, result) => {
        if (err) {
            console.error('Error inserting room type:', err);
            res.status(500).json({ error: 'An error occurred while processing your request' });
            return;
        }

        console.log('New room type inserted:', result.insertId);
        res.status(201).json({ message: 'Room type inserted successfully', roomId: result.insertId });
    });

}

module.exports = {
    newRoomType
};
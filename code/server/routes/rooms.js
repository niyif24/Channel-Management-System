const express = require('express')
const router = express.Router()

//require controllers
const { getAllRooms, getRoom, getAllRoomTypes, createRoom, editRoom, deleteRoom, newRoomType } = require("../controllers/rooms");

//Select all rooms for display
router.route("/").get(getAllRooms);
 
// Get the details for a specific room based on room id
router.route("/:id").get(getRoom);

//Select all room types for dropdown display
router.route("/roomType/search").get(getAllRoomTypes);

// Create new room
router.route("/create").post(createRoom);

// Edit room details based on room id
router.route("/edit").put(editRoom);

// Delete room based on room id
router.route("/delete/:id").delete(deleteRoom);

//  create new room type
router.route('/roomType/create').post(newRoomType);

module.exports = router;

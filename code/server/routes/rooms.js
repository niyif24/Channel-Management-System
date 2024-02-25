const express = require('express')
const router = express.Router()

// require controllers
const {newRoomType} = require( '../controllers/rooms.js');

// routes

//  create new room type
router.post('/roomType/create', newRoomType);

module.exports = router;

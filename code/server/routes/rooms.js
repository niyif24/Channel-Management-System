const express = require('express')
const router = express.Router()

// require controllers
import {newRoomType} from '../controllers/rooms.js'

// routes

//  create new room type
router.post('/', newRoomType);

export default router;

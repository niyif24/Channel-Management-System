const db = require("../config/db");
const getCurrentDateTime = require("../lib/currentDateTime");

// Select all bookings for display
const getAllBookings = async (req, res) => {
  const sql =
    "SELECT booking_id, booking.guest_id, date_booking_made, channel, total_price, total_rooms_booked, booking.notes , first_name, last_name, phone_number, email_address FROM booking, guest WHERE booking.guest_id = guest.guest_id";
  await db.query(sql, (err, result) => {
    if (err) {
      res.status(500).json({ message: err.message });
      return;
    }

    if (result.length === 0) {
      res.status(404).json({ message: "No bookings found" });
      return;
    }

    res.status(200).json(result);
  });
};

// Create a new booking after adding rooms
/*
    Sample request body for creating a new booking:
    {
        "rooms" : [
            {
                "roomId" : 1,
                "checkInDate": "2024-03-03",
                "checkOutDate": "2024-03-04",
            },
            {
                "roomId" : 2,
                "checkInDate": "2024-03-03",
                "checkOutDate": "2024-03-04",
            }
        ]
        "guestId": 11,
        "channel": "Shopify",
        "notes": "Room with a view"
    }
 */
const createBooking = async (req, res) => {
  try {
    let { bookingId, rooms, guestId, channel, notes } = req.body;

    // Start a transaction
    await query("START TRANSACTION");

    try {
      // insert new reservations for each room
      const { totalPrice, newReservationIds } = await insertIntoReservation(
        true,
        bookingId,
        rooms
      );

      // insert a new booking with the guest ID, channel, total price, total rooms booked, and notes with booking ID as auto-increment
      const insertBooking =
        "INSERT INTO booking (guest_id, date_booking_made, channel, total_price, total_rooms_booked, notes) VALUES (?, ?, ?, ?, ?, ?)";
      const bookingResult = await query(insertBooking, [
        guestId,
        getCurrentDateTime(),
        channel,
        totalPrice,
        rooms.length,
        notes,
      ]);

      // get the booking ID of the newly inserted booking
      bookingId = bookingResult.insertId;

      // update the reservation table with the booking ID
      const updateReservation =
        "UPDATE reservation SET booking_id = ? WHERE reservation_id IN (?)";
      await query(updateReservation, [bookingId, newReservationIds]);

      // Commit the transaction
      await query("COMMIT");

      res.status(200).json({
        message: "New booking created with booking ID: " + bookingId,
        details: {
          bookingId: bookingId,
          rooms: rooms,
          guestId: guestId,
          channel: channel,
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

// Edit booking based on an existing booking ID
/*
    Sample request body for editing an existing booking:
    {
        "bookingId": 13,
        "rooms" : [
            {
                "roomId" : 1,
                "checkInDate": "2024-03-03",
                "checkOutDate": "2024-03-04",
            },
            {
                "roomId" : 2,
                "checkInDate": "2024-03-03",
                "checkOutDate": "2024-03-04",
            }
        ]
        "guestId": 11,
        "channel": "Shopify",
        "notes": "Room with a view"
    }
 */
const editBooking = async (req, res) => {
  try {
    let { bookingId, rooms, guestId, channel, notes } = req.body;

    // Start a transaction
    await query("START TRANSACTION");

    try {
      // delete all existing reservations for the booking
      const deleteReservation = "DELETE FROM reservation WHERE booking_id = ?";
      await query(deleteReservation, [bookingId]);

      // insert new reservations for each room
      const { totalPrice } = await insertIntoReservation(
        false,
        bookingId,
        rooms
      );

      // update the booking table with the new total price, total rooms booked, and notes
      const updateBooking =
        "UPDATE booking SET guest_id = ?, channel = ?, total_price = ?, total_rooms_booked = ?, notes = ? WHERE booking_id = ?";
      await query(updateBooking, [
        guestId,
        channel,
        totalPrice,
        rooms.length,
        notes,
        bookingId,
      ]);

      // Commit the transaction
      await query("COMMIT");

      res.status(200).json({
        message: "Edited booking ID: " + bookingId,
        details: {
          bookingId: bookingId,
          rooms: rooms,
          guestId: guestId,
          channel: channel,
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

// Delete an existing booking based on booking ID (with all reservations)
const deleteBooking = async (req, res) => {
  const bookingId = req.params.id;

  // Start a transaction
  await query("START TRANSACTION");

  try {
    // delete all existing reservations for the booking
    const deleteReservation = "DELETE FROM reservation WHERE booking_id = ?";
    await query(deleteReservation, [bookingId]);

    // delete the booking
    const deleteBooking = "DELETE FROM booking WHERE booking_id = ?";
    await query(deleteBooking, [bookingId]);

    // Commit the transaction
    await query("COMMIT");

    res.status(200).json({
      message: "Deleted booking ID: " + bookingId,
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

// Filter out available rooms based on room type date range
/*
  Sample request body:
    {
        "roomTypeID": 1,
        "checkInDate": "2024-03-03",
        "checkOutDate": "2024-03-05"
    }
*/
const filterRooms = async (req, res) => {
  const { roomTypeID, checkInDate, checkOutDate } = req.body;

  // select all rooms of the specified room type that the required check-in and check-out dates are not between the existing check-in and check-out dates
  // if reservation status is cancelled, it is considered available
  const sql =
    "SELECT room.*, room_type.room_type_name FROM room NATURAL JOIN room_type WHERE room_type_id = ? AND room_id NOT IN (SELECT room_id FROM reservation WHERE reservation_status != " +
    "'cancelled'" +
    "AND (checkin_date BETWEEN ? AND ?) OR (checkout_date BETWEEN ? AND ?))";
  const params = [
    roomTypeID,
    checkInDate,
    checkOutDate,
    checkInDate,
    checkOutDate,
  ];

  // Start a transaction
  // Start a transaction
  await query("START TRANSACTION");

  try {
    await db.query(sql, params, (err, result) => {
      if (err) {
        res.status(500).json({ message: err.message });
        return;
      }
      res.status(200).json(result);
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

const getBookingDetails = async (req, res) => {
  const bookingId = req.params.id;

  // select the booking details and all associated reservations
  const sql =
    "SELECT *, booking.notes as booking_notes FROM booking, reservation, guest, room, room_type WHERE booking.booking_id = ? AND reservation.booking_id = ? AND booking.guest_id = guest.guest_id AND room.room_id = reservation.room_id AND room.room_type_id = room_type.room_type_id";
  const params = [bookingId, bookingId];

  // Start a transaction
  await query("START TRANSACTION");

  try {
    await db.query(sql, params, (err, result) => {
      if (err) {
        res.status(500).json({ message: err.message });
        return;
      }

      if (result && result.length > 0) {
        const response = {
          booking_id: result[0].booking_id,
          guest_id: result[0].guest_id,
          first_name: result[0].first_name,
          last_name: result[0].last_name,
          phone_number: result[0].phone_number,
          email_address: result[0].email_address,
          date_booking_made: result[0].date_booking_made,
          channel: result[0].channel,
          total_price: result[0].total_price,
          total_rooms_booked: result[0].total_rooms_booked,
          notes: result[0].booking_notes,
          reservations: result.map((entry) => {
            return {
              reservation_id: entry.reservation_id,
              room_id: entry.room_id,
              room_floor: entry.floor,
              room_type: entry.room_type_name,
              room_type_id: entry.room_type_id,
              checkin_date: entry.checkin_date,
              checkout_date: entry.checkout_date,
              price: entry.price,
              reservation_status: entry.reservation_status,
            };
          }),
        };
        res.status(200).json(response);
      } else {
        res.status(404).json({ message: "Booking not found" });
        return;
      }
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

// get the number of rooms available for a specific room type on a specific date
const getAvailableRooms = async (req, res) => {
  const roomTypeId = req.params.roomTypeId;
  const date = req.params.date;

  // select the number of rooms available for the specified room type on the specified date
  const sql =
    "SELECT COUNT(*) AS available_rooms FROM room WHERE room_type_id = ? AND room_id NOT IN (SELECT room_id FROM reservation WHERE reservation_status != " +
    "'cancelled'" +
    "AND ? BETWEEN checkin_date AND checkout_date)";
  const params = [roomTypeId, date];

  // Start a transaction
  await query("START TRANSACTION");

  try {
    await db.query(sql, params, (err, result) => {
      if (err) {
        res.status(500).json({ message: err.message });
        return;
      }

      if (result && result.length > 0) {
        const quantity = result[0].available_rooms;
        const sql2 =
          "SELECT * FROM room WHERE room_type_id = ? AND room_id NOT IN (SELECT room_id FROM reservation WHERE reservation_status != " +
          "'cancelled'" +
          "AND ? BETWEEN checkin_date AND checkout_date)";

        db.query(sql2, params, (err, result) => {
          if (err) {
            res.status(500).json({ message: err.message });
            return;
          }
          res.status(200).json({
            available_rooms: quantity,
            roomsIds: result.map((entry) => {
              return entry.room_id;
            }),
          });
        });
      } else {
        res.status(404).json({ message: "Room type not available" });
        return;
      }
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

// simulating new bookings from external platforms, e.g. AirBnB, Booking.com, etc.
const processBookingRequest = async (req, res) => {

  try {

    let { bookingId, rooms, guestId, channel, notes } = req.body;
    const { socketModule } = req;

    // Start a transaction
    await query("START TRANSACTION");

    try {
      // insert new reservations for each room
      const { totalPrice, newReservationIds } = await insertIntoReservation(
        true,
        bookingId,
        rooms
      );

      // insert a new booking with the guest ID, channel, total price, total rooms booked, and notes with booking ID as auto-increment
      const insertBooking =
        "INSERT INTO booking (guest_id, date_booking_made, channel, total_price, total_rooms_booked, notes) VALUES (?, ?, ?, ?, ?, ?)";
      const bookingResult = await query(insertBooking, [
        guestId,
        getCurrentDateTime(),
        channel,
        totalPrice,
        rooms.length,
        notes,
      ]);

      // get the booking ID of the newly inserted booking
      bookingId = bookingResult.insertId;

      // update the reservation table with the booking ID
      const updateReservation =
        "UPDATE reservation SET booking_id = ? WHERE reservation_id IN (?)";
      await query(updateReservation, [bookingId, newReservationIds]);

      // Commit the transaction
      await query("COMMIT");

      // emit event "bookingProcessed" to all connected clients
      socketModule.emitEvent("bookingProcessed", { message: "New booking created with booking ID: " + bookingId });

      res.status(200).json({
        message: "New booking created with booking ID: " + bookingId,
        details: {
          bookingId: bookingId,
          rooms: rooms,
          guestId: guestId,
          channel: channel,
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

// Helper function to insert into the reservation table, for each room
const insertIntoReservation = async (newBooking, bookingId, rooms) => {
  let totalPrice = 0;
  let newReservationIds = [];

  // Loop through each newly added room
  for (let i = 0; i < rooms.length; i++) {
    const { roomId, checkInDate, checkOutDate } = rooms[i];

    // get the price per night for the room
    const getRoomPrice = "SELECT price_per_night FROM room WHERE room_id = ?";
    const roomResult = await query(getRoomPrice, [roomId]);

    if (roomResult.length === 0 || !roomResult[0].price_per_night) {
      throw new Error("Room price not found for the specified room ID");
    }

    const pricePerNight = roomResult[0].price_per_night;

    // add the price to the total price, to be stored in the booking table later
    totalPrice += pricePerNight;

    let insertReservation;
    let paramsList;

    // if it's a new booking, insert a new reservation without a booking ID (auto-increment), otherwise, insert a new reservation with the specific booking ID
    if (newBooking) {
      insertReservation =
        "INSERT INTO reservation (room_id, checkin_date, checkout_date, price) VALUES (?, ?, ?, ?)";
      paramsList = [roomId, checkInDate, checkOutDate, pricePerNight];
    } else {
      insertReservation =
        "INSERT INTO reservation (booking_id, room_id, checkin_date, checkout_date, price) VALUES (?, ?, ?, ?, ?)";
      paramsList = [
        bookingId,
        roomId,
        checkInDate,
        checkOutDate,
        pricePerNight,
      ];
    }

    const reservationResult = await query(insertReservation, paramsList);
    const reservationId = reservationResult.insertId;
    newReservationIds.push(reservationId);
  }

  return { totalPrice, newReservationIds };
};

module.exports = {
  getAllBookings,
  createBooking,
  editBooking,
  deleteBooking,
  filterRooms,
  getBookingDetails,
  processBookingRequest,
  getAvailableRooms,
};

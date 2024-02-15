const db = require("../config/db");
const getCurrentDateTime = require("../lib/currentDateTime");

// Select all bookings for display
const getAllBookings = async (req, res) => {
  const sql = "SELECT * FROM booking";
  await db.query(sql, (err, result) => {
    if (err) {
      res.status(500).json({ message: err.message });
      return;
    }
    res.status(200).json(result);
  });
};

// Add room for an existing/new booking
/*
    Sample request body for creating a new booking:
    {
        "newBooking": true,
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

    {
        "newBooking": false,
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
    }
 */
const createBooking = async (req, res) => {
  try {
    let { newBooking, bookingId, rooms, guestId, channel, notes } = req.body;
    let totalPrice = 0;

    const newReservationIds = [];

    // Start a transaction
    await query("START TRANSACTION");

    try {
      for (let i = 0; i < rooms.length; i++) {
        const { roomId, checkInDate, checkOutDate } = rooms[i];

        const getRoomPrice =
          "SELECT price_per_night FROM room WHERE room_id = ?";
        const roomResult = await query(getRoomPrice, [roomId]);

        if (roomResult.length === 0 || !roomResult[0].price_per_night) {
          throw new Error("Room price not found for the specified room ID");
        }

        const pricePerNight = roomResult[0].price_per_night;
        totalPrice += pricePerNight;

        let insert_reservation;
        let params_list;

        if (newBooking) {
          insert_reservation =
            "INSERT INTO reservation (room_id, checkin_date, checkout_date, price) VALUES (?, ?, ?, ?)";
          params_list = [roomId, checkInDate, checkOutDate, pricePerNight];
        } else {
          insert_reservation =
            "INSERT INTO reservation (booking_id, room_id, checkin_date, checkout_date, price) VALUES (?, ?, ?, ?, ?)";
          params_list = [
            bookingId,
            roomId,
            checkInDate,
            checkOutDate,
            pricePerNight,
          ];
        }

        const reservationResult = await query(insert_reservation, params_list);
        const reservationId = reservationResult.insertId;
        newReservationIds.push(reservationId);
      }

      if (newBooking) {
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

        bookingId = bookingResult.insertId;

        const updateReservation =
          "UPDATE reservation SET booking_id = ? WHERE reservation_id IN (?)";
        await query(updateReservation, [bookingId, newReservationIds]);
      } else {
        const getBooking = "SELECT * FROM booking WHERE booking_id = ?";
        const bookingResult = await query(getBooking, [bookingId]);

        if (bookingResult.length === 0) {
          throw new Error("Booking not found for the specified booking ID");
        }

        const originalTotalPrice = bookingResult[0].totalPrice;
        const originalRoomCount = bookingResult[0].total_rooms_booked;

        const updatedTotalPrice = originalTotalPrice + totalPrice;
        const updatedRoomCount = originalRoomCount + rooms.length;

        const updateBookingPrice =
          "UPDATE booking SET total_price = ?, total_rooms_booked = ? WHERE booking_id = ?";
        await query(updateBookingPrice, [
          updatedTotalPrice,
          updatedRoomCount,
          bookingId,
        ]);
      }

      // Commit the transaction
      await query("COMMIT");

      res.status(200).json({
        message: newBooking ? "New booking created" : "Rooms added to booking",
        details: {
          newBooking: newBooking,
          bookingId: bookingId,
          rooms: rooms,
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
  getAllBookings,
  createBooking,
};

const db = require("../config/db");
const getCurrentDateTime = require("../lib/currentDateTime");

// // Select all bookings for display
// const getAllBookings = async (req, res) => {
//   const sql = "SELECT * FROM booking";
//   await db.query(sql, (err, result) => {
//     if (err) {
//       res.status(500).json({ message: err.message });
//       return;
//     }
//     res.status(200).json(result);
//   });
// };

// functions

const getAllGuests = async (req, res ) => {
    // try {n
    const sql = "SELECT * FROM guest"
    await db.query(sql, (err, result) => {
        if(err) {
            res.status(500).json({ message: err.message });
            return;
        }
        res.status(200).json(result);
    });
    // }
    // catch {
    // }
}

const createNewGuest = async (req, res ) => {
const sql = "SELECT * FROM guest"
await db.query(sql, (err, result) => {
    if(err) {
        res.status(500).json({ message: err.message });
        return;
    }
    res.status(200).json(result);s
  });

}

// const createBooking = async (req, res) => {
//     try {

//       let { newBooking, bookingId, rooms, guestId, channel, notes } = req.body;
//       let totalPrice = 0;
  
//       // to store all new reservation IDs
//       const newReservationIds = [];
  
//       // Start a transaction
//       await query("START TRANSACTION");
  
//       try {
//         // Loop through each newly added room
//         for (let i = 0; i < rooms.length; i++) {
//           const { roomId, checkInDate, checkOutDate } = rooms[i];
  

//           // get the price per night for the room
//           const getRoomPrice =
//             "SELECT price_per_night FROM room WHERE room_id = ?";
//           const roomResult = await query(getRoomPrice, [roomId]);
  

//           if (roomResult.length === 0 || !roomResult[0].price_per_night) {
//             throw new Error("Room price not found for the specified room ID");
//           }
  

//           const pricePerNight = roomResult[0].price_per_night;
  
//           // add the price to the total price, to be stored in the booking table later
//           totalPrice += pricePerNight;
  
//           let insert_reservation;
//           let params_list;
  
//           // if it's a new booking, insert a new reservation without a booking ID (auto-increment), otherwise, insert a new reservation with the specific booking ID
//           if (newBooking) {
            
//             insert_reservation =
//               "INSERT INTO reservation (room_id, checkin_date, checkout_date, price) VALUES (?, ?, ?, ?)";
//             params_list = [roomId, checkInDate, checkOutDate, pricePerNight];

//           } else {

//             insert_reservation = "INSERT INTO reservation (booking_id, room_id, checkin_date, checkout_date, price) VALUES (?, ?, ?, ?, ?)";
//                 params_list = [
//                     bookingId,
//                     roomId,
//                     checkInDate,
//                     checkOutDate,
//                     pricePerNight,
//                 ];
//           }
  
//           // insert the reservation
//           const reservationResult = await query(insert_reservation, params_list);
//           const reservationId = reservationResult.insertId;
//           newReservationIds.push(reservationId);
//         }
  
//         // if it's a new booking, insert a new booking with the guest ID, channel, total price, total rooms booked, and notes
//         if (newBooking) {
//           const insertBooking = "INSERT INTO booking (guest_id, date_booking_made, channel, total_price, total_rooms_booked, notes) VALUES (?, ?, ?, ?, ?, ?)";
          
//           const bookingResult = await query(insertBooking, [
//             guestId,
//             getCurrentDateTime(),
//             channel,
//             totalPrice,
//             rooms.length,
//             notes,
//           ]);
  
//           // get the booking ID of the newly inserted booking
//           bookingId = bookingResult.insertId;
  
//           // update the reservation table with the booking ID
//           const updateReservation = "UPDATE reservation SET booking_id = ? WHERE reservation_id IN (?)";
//           await query(updateReservation, [bookingId, newReservationIds]);
  
//         } else {
  
//           // if it's not a new booking, have to update the total price and total rooms booked in the booking table since new rooms are added
//           const getBooking = "SELECT * FROM booking WHERE booking_id = ?";
//           const bookingResult = await query(getBooking, [bookingId]);
  
//           if (bookingResult.length === 0) {
//             throw new Error("Booking not found for the specified booking ID");
//           }
  
//           const originalTotalPrice = bookingResult[0].totalPrice;
//           const originalRoomCount = bookingResult[0].total_rooms_booked;
  
//           const updatedTotalPrice = originalTotalPrice + totalPrice;
//           const updatedRoomCount = originalRoomCount + rooms.length;
  
//           const updateBookingPrice = "UPDATE booking SET total_price = ?, total_rooms_booked = ? WHERE booking_id = ?";
//           await query(updateBookingPrice, [
//             updatedTotalPrice,
//             updatedRoomCount,
//             bookingId,
//           ]);
//         }
  
  //       // Commit the transaction
  //       await query("COMMIT");
  
  //       res.status(200).json({
          
  //         message: newBooking ? "New booking created" : "Rooms added to booking",
  //         details: {
  //           newBooking: newBooking,
  //           bookingId: bookingId,
  //           rooms: rooms,
  //         },
  //       });
  //     } catch (error) {
  //       // Rollback the transaction in case of an error
  //       await query("ROLLBACK");
  //       throw error; // Re-throw the error for the outer catch block
  //     }
  //   } catch (error) {
  //     res.status(500).json({
  //       message: "An error occurred",
  //       error: error.message,
  //     });
  //   }
  // };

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
    createNewGuest,
  };
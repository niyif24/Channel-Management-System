# Backend API documentation

Author: Jia Chau, Casey Cramp

This document is intended specify clearly each API endpoint and their respective use cases.

All endpoints URL must be prefixed with the host IP and the port number, i.e. 8080.

## Bookings

#### API Endpoint Bookings:
`http://localhost:8080/api/bookings`
	
| ID | Endpoint | HTTP method | Description | Contributor | Request body/ Params | Response |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| B1 | /api/bookings | GET | Select all rooms for display | Jay | - | https://prnt.sc/73jfVMPoLcDg |
| B2 | /api/bookings/create | POST | Create a new booking after adding rooms | Jay | https://prnt.sc/XTVOlSRxodA0 | https://prnt.sc/8g3JQWEmdcZe |
| B3 | /api/bookings/edit | PUT | Edit an existing booking | Jay | https://prnt.sc/EAnWGAhUBLZQ | https://prnt.sc/esLs7Muuo0iE |
| B4 | /api/bookings/delete/:id | DELETE | Delete an existing booking (and all reservations) | Jay | - | https://prnt.sc/6Z8f0uVHTCc7 |
| B5 | /api/bookings/filterRooms | POST | Added api for filtering available rooms based on room type and date range | Jay | https://prnt.sc/NVIeEQFWt8AI | https://prnt.sc/V2cZrWvOYM9x |
| B6 | /api/bookings/bookingDetails/:id | GET | Select booking details (and associated reservations) for a specific booking id (for auto-input when editing) | Jay | - | https://prnt.sc/lgepj5Oymmpy |

#### API Endpoint Guests:
`http://localhost:8080/api/bookings`
	
| ID  | Endpoint           | HTTP method | Description                   | Contributor | Request body/ Params         | Response                     |
| --- | ------------------ | ----------- | ----------------------------- | ----------- | ---------------------------- | ---------------------------- |
| G1  | /api/guests        | GET         | Select all guests for display | Casey       | -                            | https://prnt.sc/vP6wOg-PRONh |
| G2  | /api/guests/create | POST        | Create a new guest            | Casey       | https://prnt.sc/7NkVzbezac7k | https://prnt.sc/YJo3DVQQC-Fx |
| G3  | /api/guests/edit   | PUT         | Edit an existing guest        | Casey       | https://prnt.sc/Ep67duodYzsm | https://prnt.sc/oCDrD7KDxD1a |
| G4  | /api/guests/delete | DELETE      | Delete an existing guest      | Casey       | https://prnt.sc/zwKY_hvXQpaq | https://prnt.sc/aGpdf_PdQudW |

#### API Endpoint Rooms:
`http://localhost:8080/api/rooms`
	
| ID  | Endpoint           | HTTP method | Description                   | Contributor | Request body/ Params         | Response                     |
| --- | ------------------ | ----------- | ----------------------------- | ----------- | ---------------------------- | ---------------------------- |
| RO1 | /api/rooms | GET | Select all rooms for display | Marquese | - | https://prnt.sc/vP6wOg-PRONh |
| RO2 | /api/rooms/roomtype | GET | Select all guests for display | Marquese | - | https://prnt.sc/vP6wOg-PRONh |
| RO3 | /api/rooms/create | POST | Create new room | Marquese | https://prnt.sc/7NkVzbezac7k | https://prnt.sc/YJo3DVQQC-Fx |
| RO4 | /api/rooms/edit | PUT | Edit room details based on room id | Marquese | https://prnt.sc/Ep67duodYzsm | https://prnt.sc/oCDrD7KDxD1a |
| RO5 | /api/rooms/delete/:id | DELETE | Delete room based on room id | Marquese | https://prnt.sc/zwKY_hvXQpaq | https://prnt.sc/aGpdf_PdQudW |

**General Notes:** 
- for `G1` no input body request required. API call returns all from database.
- for `G3`, first search for the guest, locate the ID, insert the ID into the request body with all the guest attributes (these are the updated details with the original ID).
- for performance, may be better to query based on ID instead of returning every guest within the database
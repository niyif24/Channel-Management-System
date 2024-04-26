# Backend API documentation

Author: Jia Chau, Casey Cramp, Oluniyi Fakoyede

This document is intended specify clearly each API endpoint and their respective use cases.

All endpoints URL must be prefixed with the host IP and the port number, i.e. 8080.

#### API Endpoint Dashboard:
`http://localhost:8080/api/dashboard`

| ID | Endpoint                            | HTTP method | Description                                                                                          | Contributor | Request body/ Params         | Response                     |
|----|-------------------------------------|-------------|------------------------------------------------------------------------------------------------------|-------------|------------------------------|------------------------------|
| D1 | /api/dashboard/occupancy            | GET         | Calculates occupancy rate for each month for the last 6 months across all hotels the company manages | Niyi        | -                            | https://prnt.sc/PLMHVa-bb8ws |
| D2 | /api/dashboard/bookings             | GET         | Calculates the number of bookings for each month for the last 6 months and the percentage change     | Niyi        | -                            | https://prnt.sc/-iev3Cp9oyMH |
| D3 | /api/dashboard/revenue              | GET         | Calculates the amount of revenue for each month for the last 6 months and the percentage change      | Niyi        | -                            | https://prnt.sc/gmmPO4V5Hppu |
| D4 | /api/dashboard/top5/:month          | GET         | Gets the top 5 bookings for the specified month                                                      | Niyi        | https://prnt.sc/H4m6GSEMeH4- | https://prnt.sc/XWNLn5tvPYqz |
| D5 | /api/dashboard/sourcerevenue/:month | GET         | Gets all sources’ total revenue for a specific month                                                 | Niyi        | https://prnt.sc/H4m6GSEMeH4- | https://prnt.sc/Bnpap_r4xGZn |

## Bookings

#### API Endpoint Bookings:
`http://localhost:8080/api/bookings`
	
| ID | Endpoint | HTTP method | Description | Contributor | Request body/ Params | Response |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| B1 | /api/bookings | GET | Select all bookings for display | Jay | - | https://prnt.sc/73jfVMPoLcDg |
| B2 | /api/bookings/create | POST | Create a new booking after adding rooms | Jay | https://prnt.sc/XTVOlSRxodA0 | https://prnt.sc/8g3JQWEmdcZe |
| B3 | /api/bookings/edit | PUT | Edit an existing booking | Jay | https://prnt.sc/esLs7Muuo0iE | https://prnt.sc/EAnWGAhUBLZQ |
| B4 | /api/bookings/delete/:id | DELETE | Delete an existing booking (and all reservations) | Jay | - | https://prnt.sc/6Z8f0uVHTCc7 |
| B5 | /api/bookings/filterRooms | POST | Added api for filtering available rooms based on room type and date range | Jay | https://prnt.sc/NVIeEQFWt8AI | https://prnt.sc/V2cZrWvOYM9x |
| B6 | /api/bookings/bookingDetails/:id | GET | Select booking details (and associated reservations) for a specific booking id (for auto-input when editing) | Jay | - | https://prnt.sc/nmfhx0KJs_ft |
| B7 | /api/bookings/availableRooms/:roomTypeId/:date| GET | Calculate the number of available rooms for a specific room type on a specific date | Jay | [ExampleURL](https://prnt.sc/MZhkI-zNkRc4) | https://prnt.sc/Cyxk5ikwPVv2 |
| B8 | /api/bookings/processBooking | POST | To simulate bookings coming in from different OTAs | Jay | https://prnt.sc/XTVOlSRxodA0 | https://prnt.sc/8g3JQWEmdcZe |

#### API Endpoint Guests:
`http://localhost:8080/api/guests`
	
| ID  | Endpoint           | HTTP method | Description                   | Contributor | Request body/ Params         | Response                     |
| --- | ------------------ | ----------- | ----------------------------- | ----------- | ---------------------------- | ---------------------------- |
| G1  | /api/guests        | GET         | Select all guests for display | Casey       | -                            | https://prnt.sc/vP6wOg-PRONh |
| G2  | /api/guests/create | POST        | Create a new guest            | Casey       | https://prnt.sc/U4QpLjkhtPrb | https://prnt.sc/0vziqXcK_WPt |
| G3  | /api/guests/edit   | PUT         | Edit an existing guest        | Casey       | https://prnt.sc/Xj7_X4E59_0R | https://prnt.sc/7pW_neSl_iZw |
| G4  | /api/guests/delete/:id | DELETE      | Delete an existing guest  | Casey       |                              | https://prnt.sc/rOWGIcWxBK18 |
| G5  | /api/guests/:id    | GET          | Select a specific guest      | Jay         |        -                     | https://prnt.sc/Fl1A10qGLVSS |

#### API Endpoint Rooms:
`http://localhost:8080/api/rooms`
	
| ID  | Endpoint                   | HTTP method | Description                        | Contributor | Request body/ Params         | Response                     |
|-----|----------------------------|-------------|------------------------------------|-------------|------------------------------|------------------------------|
| RO1 | /api/rooms                 | GET         | Select all rooms for display       | Marquese    | -                            | https://prnt.sc/3BjxZQxn-Ff4 |
| RO2 | /api/rooms/roomType/search | GET         | Select all guests for display      | Marquese    | -                            | https://prnt.sc/vhKLoEV0CXld |
| RO3 | /api/rooms/create          | POST        | Create new room                    | Marquese    | https://prnt.sc/c6tRagLfFcqE | https://prnt.sc/qLMS9Z_68dI5 |
| RO4 | /api/rooms/edit            | PUT         | Edit room details based on room id | Marquese    | https://prnt.sc/-xqpvB0-ANb5 | https://prnt.sc/-LL8LFM1woGY |
| RO5 | /api/rooms/delete/:id      | DELETE      | Delete room based on room id       | Marquese    | https://prnt.sc/wzGWqYean8tq | https://prnt.sc/EeuZqZcFql1H |
| RO6 | /api/rooms/roomType/create | GET         | Create new room type               | Niyi        | -                            | https://prnt.sc/wg8JxXj05i-L |
| RO7 | /api/rooms/:id             | GET         | Get details of a specific room     | Jay         | -                            | https://prnt.sc/vkBr6lwXE1hJ |

#### API Endpoint Reservations:
`http://localhost:8080/api/reservations`

| ID  | Endpoint                             | HTTP method | Description                                                                    | Contributor | Request body/ Params         | Response                     |
|-----|--------------------------------------|-------------|--------------------------------------------------------------------------------|-------------|------------------------------|------------------------------|
| RE1 | /api/reservations/:id                | GET         | Select all reservations for a specific room id                                 | Niyi        | https://prnt.sc/4D1Jm_C0vSm0 | https://prnt.sc/NESegmE-o86B |
| RE2 | /api/reservations/:id/:date          | GET         | Select all reservations for a specific room id and date                        | Niyi        | https://prnt.sc/8Or2x0zammmg | https://prnt.sc/NESegmE-o86B |
| RE3 | /api/reservations/bookingDetails/:id | GET         | Select booking details (and associated reservations) for a specific booking id | Niyi        | -                            |                              |
| RE4 | /api/reservations                    | GET         | Select all reservations                                                        | Niyi        | -                            | https://prnt.sc/6401gCxXbT4L |
| RE5 | /api/reservations/edit               | PUT         | Edit an existing reservation                                                   |Tianyu      | https://prnt.sc/u-100xxycadr | https://prnt.sc/TZBgZJHX6NS5 |



**General Notes:** 
- for `G1` no input body request required. API call returns all from database.
- for `G3`, first search for the guest, locate the ID, insert the ID into the request body with all the guest attributes (these are the updated details with the original ID).
- for performance, may be better to query based on ID instead of returning every guest within the database
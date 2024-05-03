# Backend API requirement docs

- Author: Jia Chau
- Date of Writing: 3 February 2024

The purpose of this documentation is to list out required APIs/queries. This list is not exhaustive.

### Some common api endpoints convention

#### 1. Use plural nouns for resource names:
- Good: `/users`
- Not as Good: `/user`

#### 2. Use HTTP Methods for Actions:

- GET: Retrieve a resource or collection.
- POST: Create a new resource or perform an action.
- PUT or PATCH: Update an existing resource.
- DELETE: Remove a resource.
- Examples:
    - GET /users
    - POST /users
    - GET /users/123
    - PUT /users/123
    - DELETE /users/123


#### 3. Use HTTP Status Codes:
- Use appropriate HTTP status codes to indicate the success or failure of a request.
- Examples:
    - `200 OK` for a successful GET request.
    - `201 Created` for a successful POST request.
    - `204 No Content` for a successful DELETE request.
    - `404 Not Found` for a resource that doesn't exist.

#### 4. Use meaningful routing names
- Our system is mainly divided into four functional areas: `bookings`, `reservations`, `rooms`, `guests`. (not exhaustive)
- Examples:
    - `http://localhost:8080/api/bookings/1001` - POST
    - `http://localhost:8080/api/rooms` - GET

Also please note that we shouldn't hardcode the host name, i.e. localhost into the API. As localhost will no longer be defined when the website is live on the server. We should use environment variables instead, to be implemented soon.

Once tasks are delegated, you're expected to initiate discussions with the corresponding frontend team member who wrote the UI (or at least try to understand from the frontend code) to identify the request body and response format. 

#### The API would not be of much use if the request body and response format are incorrectly structured.
## `Get`
| ID | Description | Contributor | Remark | Completed |
| ---- | ---- | ---- | ---- | ---- |
| G1 | Select all rooms for display [View screenshot](https://prnt.sc/_IudzJe6sEIr) | Marquese  | Tested - Complete  | 24/02/2024 |
| G2 | Select all room types for dropdown display [View screenshot](https://prnt.sc/C0WptluFbshD) | Marquese | Tested - Complete | 24/02/2024 |
| G3 | Select all reservations for a specific room id [View screenshot](https://prnt.sc/Cx4-l4UPES0W) | Niyi | Tested - Complete | 21/02/2024  |
| G4 | Select all reservations for a specific room id and date (for calendar) | Niyi | Tested - Complete | 21/02/2024 |
| G5 | Select all bookings for display [View screenshot](https://prnt.sc/ce1iJYCwkJlz) | Jay | Tested - Complete | 11/02/2024 |
| G6 | Select all guests for display [View screenshot](https://prnt.sc/WuOev23uB8ZY) | Casey | Tested - Complete | 21/02/2024 |
| G7 | Select available rooms based on room type, check-in and check-out date (filtering) [View screenshot](https://prnt.sc/HUdvaRDQ1fZI) | Jay | Tested - Complete | 18/02/2024  |
| G8 | Select booking details (and associated reservations) for a specific booking id (for auto-input when editing). | Jay | Tested - Complete | 25/2/2024 |
## `Post`
| ID | Description | Contributor | Remark | Completed |
| ---- | ---- | ---- | ---- | ---- |
| POS1 | Create new room | Marquese  | Tested - Complete  | 24/04/2024  |
| POS2 | Create new room type | Niyi | Tested - Complete | 23/04/2024 |
| POS3 | Add room for specific booking id [View screenshot](https://prnt.sc/HUdvaRDQ1fZI) | Jay | Removed  | - |
| POS4 | Create new booking (after adding rooms) | Jay | Tested - Complete | 15/02/2024 |
| POS5 | Create new guest | Casey | Tested - Complete - "{ "message": "New guest created with guest ID: 62","details": {"guest_id": 62 }}" | 22/02/2024 |
## `Put`
| ID | Description | Contributor | Remark | Completed |
| ---- | ---- | ---- | ---- | ---- |
| PUT1 | Edit room details based on room id | Marquese | Tested - Complete | 24/04/2024 |
| PUT2 | Edit booking based on booking id | Jay | Tested - Complete | 16/02/2024 |
| PUT3 | Edit guest based on guest id | Casey | Tested - Complete - "Edited guest ID: 62" | 23/02/2024 |
| PUT4 | Edit reservation based on reservation id | Niyi | Removed | -  |
## `Delete`
| ID | Description | Contributor | Remark | Completed |
| ---- | ---- | ---- | ---- | ---- |
| DELETE1 | Delete room based on room id | Marquese  | Tested - Complete | 24/04/2024  |
| DELETE2 | Delete booking based on booking id | Jay | Tested - Complete | 18/02/2024 |
| DELETE3 | Delete reservation based on reservation id | Niyi  | Removed | -  |
| DELETE4 | Delete guest based on guest id | Casey  | Tested - Complete = ""message": "Deleted Guest ID: 63"" | 24/02/2024 |
#### In case you are confused about `booking` and `reservation`, please recall that one booking can have multiple reservations (different room or staying duration). As what's been implemented in the database.

## Tasks Delegation

### Jay - Bookings
1. Select all bookings for display [View screenshot](https://prnt.sc/ce1iJYCwkJlz)
2. Select available rooms based on room type, check-in and check-out date (filtering) [View screenshot](https://prnt.sc/HUdvaRDQ1fZI)
3. Add room for specific booking id [View screenshot](https://prnt.sc/HUdvaRDQ1fZI)
4. Create new booking (after adding rooms)
5. Edit booking based on booking id
6. Delete booking based on booking id

### Niyi - Reservations / Rooms
1. Select all reservations for a specific room id [View screenshot](https://prnt.sc/Cx4-l4UPES0W)
2. Select all reservations for a specific room id and date (for calendar)
3. Select booking details (and associated reservations) for a specific booking id (for auto-input when editing).
4. Create new room type

### Casey - Guests
1. Select all guests for display [View screenshot](https://prnt.sc/WuOev23uB8ZY)
2. Create new guest
3. Edit guest based on guest id
4. Delete guest based on guest id

### Marquese - Rooms
1. Select all rooms for display [View screenshot](https://prnt.sc/_IudzJe6sEIr)
2. Select all room types for dropdown display [View screenshot](https://prnt.sc/C0WptluFbshD)
3. Create new room
4. Edit room details based on room id
5. Delete room based on room id

### Link to: [Frontend-Figma](https://www.figma.com/file/Y6ASJhwsO1OY948iHxbdds/Frontend-Wireframe-Workspace?type=design&node-id=75-103&mode=design)




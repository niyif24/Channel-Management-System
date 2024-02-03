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

1. Select all rooms for display [View screenshot](https://prnt.sc/_IudzJe6sEIr)
2. Select all room types for dropdown display [View screenshot](https://prnt.sc/C0WptluFbshD)
3. Select all reservations for a specific room id [View screenshot](https://prnt.sc/Cx4-l4UPES0W)
4. Select specific room details for editing (auto-input)
5. Select all reservations for a specific room id and date (for calendar)
6. Select all bookings for display [View screenshot](https://prnt.sc/ce1iJYCwkJlz)
7. Select all guests for display [View screenshot](https://prnt.sc/WuOev23uB8ZY)
8. Select available rooms based on room type, check-in and check-out date (filtering) [View screenshot](https://prnt.sc/HUdvaRDQ1fZI)

## `Post`

1. Create new room
2. Create new room type
3. Add room for specific booking id [View screenshot](https://prnt.sc/HUdvaRDQ1fZI)
4. Create new booking (after adding rooms)
5. Create new guest

## `Put`
1. Edit room details based on room id
2. Edit booking based on booking id
3. Edit reservation based on reservation id

## `Delete`
1. Delete room based on room id
2. Delete booking based on booking id
3. Delete reservation based on reservation id

#### In case you are confused about `booking` and `reservation`, please recall that one booking can have multiple reservations (different room or staying duration). As what's been implemented in the database.








# Frontend Booking Flow Specifications

# Navigation

- [x]  Responsive UI
- [x]  Use Drawer: Done
- [x]  Button to show/ toggle: Done
- [x]  Responsive to width change: Done
- [ ]  Changes when URL changes (Partially)

# Screen 0: Booking Search

- [ ]  **search/ filter the table** not done
- [ ]  navigation to view booking
- [x]  navigation to edit bookings
- [x]  delete from table (use DELETE api) not done
- [ ]  Modify Styling and Layout according to Figma not done
- [x]  Confirmation of delete needs to be done (Needs to be discussed) not done
    - Option 1: Pop up and Confirm Button
    - Option 2: Confirm Button in the table
    - Option 3: Save Button on the pag
- [x]  use GET API to list all the bookings with guest information done
- [x]  Bug: Delay of displaying data after create a booking

# Screen 1: Create Booking

- [x]  Layout
- [x]  Responsive
- [ ]  Edit Reservation (Local)
- [ ]  Delete Reservation (Local)
- [x]  Back Button that navigates to the last screen
- [ ]  Bug: total price should be nights * price_per_night
- [x]  Save and exit (API)

# Pop-up 0: Add Reservation Pop-up

- [x]  Get all Rooms
- [x]  Confirm and Update Data in the table when adding a reservation
- [x]  Fetch all the room types for select
- [x]  Room Filter and selects
- [x]  Cancel Button or Close
- [x]  Bug: Date Selection, date in later than date out

# Pop-up 1: Edit Reservation Pop-up

- [ ]  Get the information of a reservation
- [ ]  Get the All Available Rooms (API call)
- [ ]  Confirm and Update Data in the table when adding a reservation
- [ ]  Cancel Button or Close
- [ ]  Room Filter and selects

# Screen 2: Edit Booking

- [x]  Display All data displayed for edit
    - [x]  Bug fix: Delay of Reservation Data
    - [ ]  Bug fix: Wrong Total Price
- [x]  Layout
- [x]  Responsive UI
- [ ]  Delete a reservation (Local, without API)
- [ ]  Save button that saves the edited info (API)
- [ ]  Back Button that navigates to the last screen

# Screen 3: View Booking

- [ ]  Modify Styling and Layout according to Figma
- [ ]  Responsive UI (flex-box or media queries)
- [ ]  List the details of a certain booking & all the reservations (use GET api)
- [ ]  Calculate the total of price
- [ ]  Navigate to Edit Booking
- [ ]  Back Button that navigates to the last screen

# Screen 4: Attach Guest

- [ ]  Searching/ filtering
- [ ]  Back Button that navigates to the last screen
- [ ]  List all guests using api.
- [ ]  Select a single guest
- [ ]  Pass the guest id back to create booking(data)

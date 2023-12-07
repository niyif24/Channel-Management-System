import {BrowserRouter, Route, Routes} from "react-router-dom";
import {Dashboard} from "./Dashboard";
import {Calendar} from "./Calendar"
import {Booking} from "./Booking";
import {Room} from "./Room";
import {Guest} from "./Guest/Guest";
import {EditGuest} from "./Guest/EditGuest";
import {ViewGuest} from "./Guest/ViewGuest";
import {CreateGuest} from "./Guest/CreateGuest";
import {AllBookings} from "./Guest/AllBookings";

function App() {
  return (
      <BrowserRouter>
          <Routes>
              <Route exact path="/" element={<Dashboard />} />
              <Route exact path="/calendar" element={<Calendar />} />
              <Route exact path="/booking" element={<Booking />} />
              <Route exact path="/room" element={<Room />} />
              <Route exact path="/guest" element={<Guest />} />
              <Route exact path="/guest/edit-guest" element={<EditGuest />} />
              <Route exact path="/guest/view-guest" element={<ViewGuest />} />
              <Route exact path="/guest/create-guest" element={<CreateGuest />} />
              <Route exact path="/guest/all-bookings" element={<AllBookings />} />
          </Routes>
      </BrowserRouter>
  );
}

export default App;

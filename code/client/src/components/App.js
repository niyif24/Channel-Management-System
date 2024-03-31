import {BrowserRouter, Route, Routes} from "react-router-dom";
import {Dashboard} from "./Dashboard/Dashboard";
import {Calendar} from "./Calendar/Calendar"
import {Booking} from "./Booking/Booking";
import {Room} from "./Room/Room";
import {CreateRoom} from "./Room/CreateRoom";
import {ViewRoom} from "./Room/ViewRoom";
import {CreateBooking} from "./Booking/CreateBooking";
import {NewBooking} from "./Booking/NewBooking";
import {Guest} from "./Guest/Guest";
import {EditGuest} from "./Guest/EditGuest";
import {ViewGuest} from "./Guest/ViewGuest";
import {CreateGuest} from "./Guest/CreateGuest";
import {AllBookings} from "./Guest/AllBookings";
import {Toaster} from "react-hot-toast";
import {EditBooking} from "./Booking/EditBooking";
import {ViewBooking} from "./Booking/ViewBooking";
import {EditRoom} from "./Room/EditRoom";
import 'react-big-schedule/dist/css/style.css';


export const AppRoutes = () => {
    return (
        <Routes>
            <Route exact path="/" element={<Dashboard />}/>
            <Route exact path="/dashboard" element={<Dashboard />}/>
            <Route exact path="/calendar" element={<Calendar/>} />
            <Route exact path="/booking" element={<Booking/>} />
            <Route exact path="/room" element={<Room />} />
            <Route exact path="/guest" element={<Guest />} />
            <Route exact path="/room/createroom" element={<CreateRoom />} />
            <Route exact path="/room/viewroom" element={<ViewRoom />} />
            <Route exact path="/CreateBooking" element={<CreateBooking />} />
            <Route exact path="/NewBooking" element={<NewBooking />} />
            <Route exact path="/guest/edit-guest" element={<EditGuest />} />
            <Route exact path="/guest/view-guest" element={<ViewGuest />} />
            <Route exact path="/guest/create-guest" element={<CreateGuest />} />
            <Route exact path="/guest/all-bookings" element={<AllBookings />} />
            <Route exact path="/EditBooking" element={<EditBooking />} />
            <Route exact path="/ViewBooking" element={<ViewBooking />} />
            <Route exact path="/EditRoom" element={<EditRoom />} />
        </Routes>
    )
}
function App() {
  return (
      <BrowserRouter>
          <Toaster/>
          <AppRoutes />
      </BrowserRouter>
  );
}

export default App;

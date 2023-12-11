import {BrowserRouter, Route, Routes} from "react-router-dom";
import {Dashboard} from "./Dashboard";
import {Calendar} from "./Calendar"
import {Booking} from "./Booking";
import {Room} from "./Room";
import {Guest} from "./Guest";
import {CreateBooking} from "./CreateBooking";
import {NewBooking} from "./NewBooking";

function App() {
  return (
      <BrowserRouter>
          <Routes>
              <Route exact path="/" element={<Dashboard />} />
              <Route exact path="/calendar" element={<Calendar />} />
              <Route exact path="/booking" element={<Booking />} />
              <Route exact path="/room" element={<Room />} />
              <Route exact path="/guest" element={<Guest />} />
              <Route exact path="/CreateBooking" element={<CreateBooking />} />
              <Route exact path="/NewBooking" element={<NewBooking />} />
          </Routes>
      </BrowserRouter>
  );
}

export default App;

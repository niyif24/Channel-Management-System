import {BrowserRouter, Route, Routes, useNavigate} from "react-router-dom";
import {Dashboard} from "./Dashboard/Dashboard";
import {Calendar} from "./Calendar"
import {Booking} from "./Booking";
import {Room} from "./Room";
import {Guest} from "./Guest";
import {General} from "./Dashboard/General";
import {Profitability} from "./Dashboard/Profitability";
import {FeedbackList} from "./Dashboard/FeedbackList";
function App() {

  return (
      <BrowserRouter>
          <Routes>
              <Route exact path="/" element={<Dashboard> {<General/>} </Dashboard>} />
              <Route exact path="/dashboard/general" element={<Dashboard> {<General/>} </Dashboard>} />
              <Route exact path="/dashboard/profitability" element={<Dashboard> {<Profitability/>} </Dashboard>} />
              <Route exact path="/dashboard/feedbacklist" element={<Dashboard> {<FeedbackList/>} </Dashboard>} />
              <Route exact path="/calendar" element={<Calendar/>} />
              <Route exact path="/booking" element={<Booking/>} />
              <Route exact path="/room" element={<Room />} />
              <Route exact path="/guest" element={<Guest />} />
          </Routes>
      </BrowserRouter>
  );
}

export default App;

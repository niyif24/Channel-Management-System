import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Dashboard } from "./Dashboard/Dashboard";
import { Calendar } from "./Calendar/Calendar";
import { Booking } from "./Booking/Booking";
import { Room } from "./Room/Room";
import { CreateRoom } from "./Room/CreateRoom";
import { ViewRoom } from "./Room/ViewRoom";
import { CreateBooking } from "./Booking/CreateBooking";
import { NewBooking } from "./Booking/NewBooking";
import { Guest } from "./Guest/Guest";
import { EditGuest } from "./Guest/EditGuest";
import { ViewGuest } from "./Guest/ViewGuest";
import { CreateGuest } from "./Guest/CreateGuest";
import { AllBookings } from "./Guest/AllBookings";
import Login from "./Login";
import { Toaster } from "react-hot-toast";
import { useAuth, AuthProvider } from "../auth/AuthProvider.js";
import { Navigate } from "react-router-dom";
import { EditRoom } from "./Room/EditRoom";
import "react-big-schedule/dist/css/style.css";
import serverUrl from "../config/host.js";
import { useEffect } from "react";
import toast from "react-hot-toast";
import io from "socket.io-client";
import {EditBooking} from "./Booking/EditBooking";
import {ViewBooking} from "./Booking/ViewBooking";
const socket = io(serverUrl);

export const AppRoutes = () => {
  const { isAuthenticated } = useAuth();
  const { roleSession } = useAuth();

  useEffect(() => {
      const handleBookingProcessed = (data) => {
        toast.success(data.message, { duration: 5000 });
        console.log("Booking processed:", data.message);
      };

      // Listen for the bookingProcessed event
      socket.on("bookingProcessed", handleBookingProcessed);

      // Cleanup the listener when the component unmounts or as needed
      return () => {
        socket.off("bookingProcessed", handleBookingProcessed);
      };
  }, []);

  // Define the default path based on the role
  let defaultPath = "/";
  if (roleSession === "manager") {
    defaultPath = "/dashboard";
  } else if (roleSession === "receptionist") {
    defaultPath = "/calendar";
  }

  return (
    <Routes>
      {isAuthenticated ? (
        <>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Navigate to={defaultPath} />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/room" element={<Room />} />
          <Route path="/guest" element={<Guest />} />
          <Route path="/room/createroom" element={<CreateRoom />} />
          <Route path="/room/viewroom" element={<ViewRoom />} />
          <Route path="/CreateBooking" element={<CreateBooking />} />
          <Route path="/NewBooking" element={<NewBooking />} />
          <Route path="/guest/edit-guest" element={<EditGuest />} />
          <Route path="/guest/view-guest" element={<ViewGuest />} />
          <Route path="/guest/create-guest" element={<CreateGuest />} />
          <Route path="/guest/all-bookings" element={<AllBookings />} />
          <Route exact path="/EditBooking" element={<EditBooking />} />
          <Route exact path="/ViewBooking" element={<ViewBooking />} />
          <Route exact path="/EditRoom" element={<EditRoom />} />
        </>
      ) : (
        <Route path="*" element={<Navigate to="/login" />} />
      )}
      <Route path="/login" element={<Login />} />
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Toaster />
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

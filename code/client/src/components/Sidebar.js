import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { List, ListItem, Button } from "@mui/material";
import { useAuth } from "../auth/AuthProvider.js";
import "../styles/sidebar.css";

export function Sidebar() {
  let navigate = useNavigate();
  let location = useLocation(); // Get the current location object
  const { roleSession } = useAuth();

  const handleNavigation = (path) => {
    navigate(path);
  };

  // Function to determine if the path matches the current location

  const isActive = (path, exact = "false") => {
    if (exact) {
      return location.pathname === path;
    } else {
      return location.pathname.includes(path);
    }
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <List variant="outlined" className="w-2/3 h-3/4 shadow-lg bg-white flex">
        {roleSession === "manager" && (
          <ListItem>
            <Button
              className={`nav-tab ${isActive("/") ? "active" : ""}`}
              onClick={() => handleNavigation("/")}
            >
              Dashboard
            </Button>
          </ListItem>
        )}
        <ListItem>
          <Button
            className={`nav-tab ${isActive("/calendar") ? "active" : ""}`}
            onClick={() => handleNavigation("/calendar")}
          >
            Calendar
          </Button>
        </ListItem>
        <ListItem>
          <Button
            className={`nav-tab ${isActive("/booking") ? "active" : ""}`}
            onClick={() => handleNavigation("/booking")}
          >
            Booking
          </Button>
        </ListItem>
        <ListItem>
          <Button
            className={`nav-tab ${isActive("/room") ? "active" : ""}`}
            onClick={() => handleNavigation("/room")}
          >
            Room
          </Button>
        </ListItem>
        <ListItem>
          <Button
            className={`nav-tab ${isActive("/guest") ? "active" : ""}`}
            onClick={() => handleNavigation("/guest")}
          >
            Guest
          </Button>
        </ListItem>
      </List>
    </div>
  );
}

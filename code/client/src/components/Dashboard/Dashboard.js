import { Layout } from "../Layout";
import React, { useState, useEffect } from "react";
import {
  Box,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  styled,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { General } from "./General";
import { FeedbackList } from "./FeedbackList";
import { Profitability } from "./Profitability";
import { FeedbackMetrics } from "./FeedbackMetrics";
import serverUrl from "../../config/host";
import axios from "axios";
import toast from "react-hot-toast";
import io from "socket.io-client";
const socket = io("http://localhost:8080");

export function Table() {
  return <p> Table </p>;
}
export function Charts() {
  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
    ...theme.typography.body2,
    padding: theme.spacing(2),
    textAlign: "center",
    color: theme.palette.text.secondary,
  }));
  return (
    <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
      <Grid item xs={6}>
        <Item>Chart 1 Here</Item>
      </Grid>
      <Grid item xs={6}>
        <Item>Chart 2 Here</Item>
      </Grid>
      <Grid item xs={6}>
        <Item>Chart 3 Here</Item>
      </Grid>
      <Grid item xs={6}>
        <Item>Chart 4 Here</Item>
      </Grid>
    </Grid>
  );
}
export function HTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (param) => {
    navigate(`/dashboard?section=${param}`);
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const section = params.get("section");
    switch (section) {
      case "general":
        setValue(0);
        break;
      case "profitability":
        setValue(1);
        break;
      case "feedback-list":
        setValue(2);
        break;
      case "feedback-metrics":
        setValue(3);
        break;
      default:
        setValue(0);
    }
  }, [location]);

  return (
    <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="basic tabs example"
      >
        <Tab label="General" onClick={() => handleNavigation("general")} />
        <Tab
          label="Profitability"
          onClick={() => handleNavigation("profitability")}
        />
        <Tab
          label="Feedback List"
          onClick={() => handleNavigation("feedback-list")}
        />
        <Tab
          label="Feedback Metrics"
          onClick={() => handleNavigation("feedback-metrics")}
        />
      </Tabs>
    </Box>
  );
}
export function DropDown() {
  const [value, setValue] = React.useState("7");
  const handleChange = (event) => {
    setValue(event.target.value);
  };
  return (
    <FormControl fullWidth>
      <InputLabel id="demo-simple-select-label">Time</InputLabel>
      <Select
        // labelId="demo-simple-select-label"
        // id="demo-simple-select"
        value={value}
        label="Time" // Determines
        onChange={handleChange}
      >
        <MenuItem value={1}>Last 24 Hours</MenuItem>
        <MenuItem value={7}>Last Week</MenuItem>
        <MenuItem value={30}>Last 30 Days</MenuItem>
      </Select>
    </FormControl>
  );
}
export function Dashboard() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const section = queryParams.get("section");
  const [message, setMessage] = useState("");

  const testSocket = () => {
    console.log("Testing socket.io");
    socket.emit("send_message", "Hello from client");
  };

  const getQuote = () => {
    console.log("Fetching quote...");
    axios
      .get("http://" + serverUrl + ":8080/api/tests")
      .then((res) => {
        // if get successful response from api call
        const message = res.data.message;
        setMessage(message); // Set the message in the state
        console.log(message);
      })
      .catch((err) => {
        console.log(err);
        setMessage("Unable to fetch from backend.");
      });
  };

  console.log("Message from backend: " + message);
  useEffect(() => {
    getQuote();

    const handleBookingProcessed = (data) => {
      toast.success(data.message);
      console.log("Booking processed:", data.message);
    };

    // Listen for the bookingProcessed event
    socket.on("bookingProcessed", handleBookingProcessed);

    // Cleanup the listener when the component unmounts or as needed
    return () => {
      socket.off("bookingProcessed", handleBookingProcessed);
    };
  }, []);

  const renderSection = () => {
    switch (section) {
      case "general":
        return <General />;
      case "profitability":
        return <Profitability />;
      case "feedback-list":
        return <FeedbackList />;
      case "feedback-metrics":
        return <FeedbackMetrics />;
      default:
        return <General />;
    }
  };

  return (
    <Layout>
      <div data-testid="dashboard-title" className="section-title">
        <Typography
          variant="h4"
          fontWeight="bold"
          style={{ margin: "25px 0px 25px 0px" }}
        >
          Dashboard
        </Typography>
        <p>{message}</p>
        <button onClick={testSocket}>Test Socket.IO</button>
      </div>
      <div className="section-body-container">
        <div className="section-body-header">
          <HTabs />
        </div>
        <div className="section-body-items">{renderSection()}</div>
      </div>
    </Layout>
  );
}

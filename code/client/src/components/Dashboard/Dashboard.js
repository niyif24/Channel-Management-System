import { Layout } from "../Layout";
import React, { useState, useEffect } from "react";
import {
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Typography,
} from "@mui/material";
import Box from "@mui/material/Box";
import serverUrl from "../../config/host";
import axios from "axios";
import useMediaQuery from "@mui/material/useMediaQuery";
import "../../styles/dashboard.css";
import TopDealBox from "./TopDealBox";
import BookingStatBox from "./BookingStatBox";
import OccupancyStatBox from "./OccupancyStatBox";
import RevenueStatBox from "./RevenueStatBox";
import BarChartBox from "./BarChartBox";
import PieChartBox from "./PieChartBox";
import { useAuth } from "../../auth/AuthProvider.js";

export function Dashboard() {
  const [message, setMessage] = useState("");
  const [month, setMonth] = useState("");
  const [monthsList, setMonthsList] = useState([]);
  const { roleSession } = useAuth();
  const isSmallScreen = useMediaQuery("(max-width:900px)");

  const handleChange = (event) => {
    setMonth(event.target.value);
  };

  const generateMonths = () => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const options = [];
    for (let i = 0; i < 5; i++) {
      const newMonth = (currentMonth - i + 12) % 12; // Handle wrapping from January to December
      const year = currentYear + Math.floor((currentMonth - i) / 12);

      options.push({
        value: `${newMonth + 1}-${year}`,
        label: `${monthNames[newMonth]} ${year}`,
      });
    }

    setMonthsList(options);
  };

  const getQuote = () => {
    console.log("Fetching quote...");
    axios
      .get(serverUrl + "/api/tests")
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
    generateMonths();
  }, []);

  return (
    <Layout>
      {roleSession === "manager" ? (
        <>
          <div data-testid="dashboard-title" className="section-title">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography
                variant="h4"
                fontWeight="bold"
                style={{
                  margin: "25px 30px 15px 0px",
                  fontSize: isSmallScreen ? "30px" : "38px",
                }}
              >
                Dashboard
              </Typography>
              <Box
                sx={{ minWidth: 120, width: isSmallScreen ? "180px" : "240px" }}
              >
                <InputLabel
                  style={{ fontSize: isSmallScreen ? "16px" : "18px" }}
                >
                  Month
                </InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  displayEmpty
                  value={month}
                  label="Month"
                  onChange={handleChange}
                  style={{
                    width: isSmallScreen ? "180px" : "240px",
                    fontSize: isSmallScreen ? "12px" : "16px",
                  }}
                  renderValue={(value) => {
                    const selectedOption = monthsList.find(
                      (option) => option.value === value
                    );
                    return selectedOption
                      ? selectedOption.label
                      : monthsList[0]?.label || "";
                  }}
                >
                  {monthsList.map((option) => (
                    <MenuItem
                      key={option.value}
                      value={option.value}
                      style={{ fontSize: isSmallScreen ? "12px" : "16px" }}
                    >
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </Box>
            </div>
            <p>{message} </p>
            <div className="main-grid">
              <div className="box box1">
                <TopDealBox />
              </div>
              <div className="box box2">
                <RevenueStatBox />
              </div>
              <div className="box box3">
                <OccupancyStatBox />
              </div>
              <div className="box box4">
                <BookingStatBox />
              </div>
              <div className="box box5">
                <BarChartBox />
              </div>
              <div className="box box6">
                <PieChartBox />
              </div>
            </div>
          </div>
        </>
      ) : (
        <p style={{ textAlign: "center" }}>
          You don't have access to this section. Please contact your admin.
        </p>
      )}
    </Layout>
  );
}

import { Layout } from "../Layout";
import React, { useState, useEffect } from "react";
import { Typography } from "@mui/material";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import serverUrl from "../../config/host";
import axios from "axios";
import useMediaQuery from "@mui/material/useMediaQuery";

export function Dashboard() {
  const [message, setMessage] = useState("");
  const [month, setMonth] = useState("");
  const [monthsList, setMonthsList] = useState([]);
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
    setMonth(monthsList.length > 0 ? monthsList[0].value : ""); // Set default to the first month in the list
  }, []);

  return (
    <Layout>
      <div data-testid="dashboard-title" className="section-title">
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <Typography
            variant="h4"
            fontWeight="bold"
            style={{ margin: "25px 0px 15px 0px" }}
          >
            Dashboard
          </Typography>
          <Box sx={{ minWidth: 120, width: isSmallScreen ? "180px" : "240px" }}>
            <InputLabel
              id="demo-simple-select-label"
              style={{ fontSize: isSmallScreen ? "16px" : "18px" }}
            >
              Month
            </InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={month}
              label="Month"
              onChange={handleChange}
              style={{
                width: "100%",
                fontSize: isSmallScreen ? "12px" : "16px",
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
        <p>{message}.</p>
      </div>
    </Layout>
  );
}

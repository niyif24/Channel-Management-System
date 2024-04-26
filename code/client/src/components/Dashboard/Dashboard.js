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
import toast from "react-hot-toast";
import io from "socket.io-client";
import { useAuth } from "../../auth/AuthProvider.js";
const socket = io(serverUrl);

export function Dashboard() {
  const [message, setMessage] = useState("");
  const [month, setMonth] = useState("");
  const [monthsList, setMonthsList] = useState([]);
  const [topDeals, setTopDeals] = useState([]);
  const [revenueList, setRevenueList] = useState([]);
  const [occupancyList, setOccupancyList] = useState([]);
  const [numBookingList, setNumBookingList] = useState([]);
  const [revenueSource, setRevenueSource] = useState([]);
  const { roleSession } = useAuth();
  const isSmallScreen = useMediaQuery("(max-width:900px)");

  const handleChange = (event) => {
    setMonth(event.target.value);
  };

  useEffect(() => {
    fetchTopDeals();
    fetchRevenue();
    fetchOccupancy();
    fetchTotalBookings();
    fetchRevenueSource();
  }, [month]);

  useEffect(() => {
    // getQuote();
    generateMonths();

    const handleBookingProcessed = (data) => {
      toast.success(data.message, { duration: 5000 });
      console.log("Booking processed:", data.message);
      fetchTopDeals();
      fetchRevenue();
      fetchOccupancy();
      fetchTotalBookings();
      fetchRevenueSource();
    };

    // Listen for the bookingProcessed event
    socket.on("bookingProcessed", handleBookingProcessed);

    // Cleanup the listener when the component unmounts or as needed
    return () => {
      socket.off("bookingProcessed", handleBookingProcessed);
    };
  }, []);

  const fetchTopDeals = async () => {
    if (!month) return;
    await axios
      .get(serverUrl + `/api/dashboard/top5/${month}`)
      .then((res) => {
        const topDealUsers = res.data.map((user, index) => ({
          id: index + 1,
          name: `${user.first_name} ${user.last_name}`,
          email: user.email_address,
          amount: user.price_of_booking.toFixed(2),
        }));
        setTopDeals(topDealUsers);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const fetchRevenue = async () => {
    await axios
      .get(serverUrl + `/api/dashboard/revenue`)
      .then((res) => {
        setRevenueList(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const fetchOccupancy = async () => {
    await axios
      .get(serverUrl + "/api/dashboard/occupancy")
      .then((res) => {
        setOccupancyList(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const fetchTotalBookings = async () => {
    await axios
      .get(serverUrl + "/api/dashboard/bookings")
      .then((res) => {
        setNumBookingList(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const fetchRevenueSource = async () => {
    if (!month) return;
    await axios
      .get(serverUrl + `/api/dashboard/sourcerevenue/${month}`)
      .then((res) => {
        setRevenueSource(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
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
        value: `${year}-${newMonth + 1}`,
        label: `${monthNames[newMonth]} ${year}`,
      });
    }

    setMonthsList(options);
    setMonth(options[0]?.value || "");
  };

  const getQuote = () => {
    axios
      .get(serverUrl + "/api/tests")
      .then((res) => {
        // if get successful response from api call
        const message = res.data.message;
        setMessage(message); // Set the message in the state
      })
      .catch((err) => {
        console.log(err);
        setMessage("Unable to fetch from backend.");
      });
  };

  const testSocket = () => {
    // axios
    //   .post(serverUrl + "/api/bookings/processBooking")
    //   .then((res) => {
    //   })
    //   .catch((err) => {
    //     console.log(err);
    //   });

    socket.emit("send_message", "Hello from client");
  };

  return (
    <Layout>
      <div
        data-testid="dashboard-title"
        className="section-title"
        style={{ marginBottom: "10%" }}
      >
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
          <Box sx={{ minWidth: 120, width: isSmallScreen ? "180px" : "240px" }}>
            <FormControl>
              <InputLabel style={{ fontSize: isSmallScreen ? "14px" : "16px" }}>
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
                  fontSize: isSmallScreen ? "14px" : "16px",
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
            </FormControl>
          </Box>
        </div>
        <p>{message} </p>
        <div className="main-grid">
          <div className="box box1">
            <TopDealBox topDealProp={topDeals} />
          </div>
          <div className="box box2">
            <RevenueStatBox month={month} revenueList={revenueList} />
          </div>
          <div className="box box3">
            <OccupancyStatBox month={month} occupancyList={occupancyList} />
          </div>
          <div className="box box4">
            <BookingStatBox month={month} numBookingList={numBookingList} />
          </div>
          <div className="box box5">
            <BarChartBox revenueList={revenueList} />
          </div>
          <div className="box box6">
            <PieChartBox revenueSource={revenueSource} />
          </div>
        </div>
      </div>
    </Layout>
  );
}

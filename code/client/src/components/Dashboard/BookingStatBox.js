import React from "react";
import AirlineSeatIndividualSuiteOutlinedIcon from "@mui/icons-material/AirlineSeatIndividualSuiteOutlined";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import "../../styles/dashboard.css";

function BookingStatBox(props) {
  const data = props.numBookingList;

  if (data && data.length > 6) {
    data.splice(0, data.length - 6);
  }

  const month = props.month;
  let numBookings = 0;
  let numBookingsChange = 0;

  if (data && data.length != 0) {
    const monthIndex = data.findIndex((item) => item.month === month);
    if (monthIndex !== -1) {
      numBookings = data[monthIndex].num_bookings;
      numBookingsChange = data[monthIndex].percentage_change;
    }
  }

  return (
    <div className="statBox">
      <div className="statBoxContent">
        <div className="statBoxLeft">
          <div className="statBoxTitle">
            <AirlineSeatIndividualSuiteOutlinedIcon sx={{ color: "#72BBC1" }} />
            <h5
              style={{
                display: "inline",
                margin: "0",
                color: "#07285e",
              }}
            >
              Total Bookings
            </h5>
          </div>
          <h1>{numBookings == 0 ? "" : numBookings}</h1>
        </div>

        <div className="statBoxRight">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              width={1000}
              height={200}
              data={data}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <Tooltip
                contentStyle={{ background: "transparent", border: "none" }}
                labelStyle={{ display: "none" }}
              />
              <Line
                type="monotone"
                dataKey="num_bookings"
                stroke="#8884d8"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
          <div
            style={{
              alignItems: "end",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <h3
              style={{
                color: numBookingsChange < 0 ? "#AF2001" : "#086330",
                margin: "0",
              }}
            >
              {numBookingsChange == 0 ? "" : numBookingsChange}%
            </h3>
            <span
              style={{
                color: "#333833",
                margin: "0",
                textAlign: "right",
                fontSize: "14px",
              }}
            >
              from last month
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingStatBox;

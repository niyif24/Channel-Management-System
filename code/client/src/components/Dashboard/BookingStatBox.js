import React from "react";
import AirlineSeatIndividualSuiteOutlinedIcon from "@mui/icons-material/AirlineSeatIndividualSuiteOutlined";
import "../../styles/dashboard.css";

function BookingStatBox() {
  return (
    <div className="statBox">
      <div className="statBoxTitle">
        <AirlineSeatIndividualSuiteOutlinedIcon sx={{ color: "#72BBC1" }} />
        <h5
          style={{
            display: "inline",
            margin: "0",
            fontSize: "15px",
            color: "#07285e",
          }}
        >
          Total Bookings
        </h5>
      </div>
      <div className="statBoxInfo">
        <h1>121</h1>
        <div
          style={{
            alignItems: "end",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <h3 style={{ color: "#086330", margin: "0" }}>+ 15%</h3>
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
      <div className="boxChart"></div>
    </div>
  );
}

export default BookingStatBox;

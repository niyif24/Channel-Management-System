import React from "react";
import AirlineSeatIndividualSuiteOutlinedIcon from "@mui/icons-material/AirlineSeatIndividualSuiteOutlined";
import "../../styles/dashboard.css";


function StatBox() {
  return (
    <div className="statBox">
      <div className="boxInfo">
        <div className="title">
          <AirlineSeatIndividualSuiteOutlinedIcon sx={{ color: "#48d9b0" }}/>
          <h5 style={{ display: "inline", margin: "0", fontSize: "15px" }}>Total Bookings</h5>
        </div>
      </div>
      <div className="boxChart"></div>
    </div>
  );
}

export default StatBox;

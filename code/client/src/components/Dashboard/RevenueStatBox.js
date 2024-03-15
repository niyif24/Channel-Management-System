import React from "react";
import PaidOutlinedIcon from '@mui/icons-material/PaidOutlined';
import "../../styles/dashboard.css";

function RevenueStatBox() {
  return (
    <div className="statBox">
      <div className="statBoxTitle">
        <PaidOutlinedIcon sx={{ color: "#72BBC1" }} />
        <h5
          style={{
            display: "inline",
            margin: "0",
            fontSize: "15px",
            color: "#07285e",
          }}
        >
          Total Revenue
        </h5>
      </div>
      <div className="statBoxInfo">
        <h1>£ 3420.12</h1>
        <div
          style={{
            alignItems: "end",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <h3 style={{ color: "#AF2001", margin: "0" }}>- 21%</h3>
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

export default RevenueStatBox;

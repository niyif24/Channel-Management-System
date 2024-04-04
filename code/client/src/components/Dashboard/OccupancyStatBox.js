import React from "react";
import SensorOccupiedOutlinedIcon from "@mui/icons-material/SensorOccupiedOutlined";
import {
  LineChart,
  Line,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "../../styles/dashboard.css";

function OccupancyStatBox(props) {
  const data = props.occupancyList;

  if (data && data.length > 6) {
    data.splice(0, data.length - 6);
  }

  const month = props.month;
  let occupancyRate = 0;
  let occupancyRateChange = 0;

  if (data && data.length != 0) {
    const monthIndex = data.findIndex((item) => item.month === month);
    if(monthIndex !== -1) {
      occupancyRate = data[monthIndex].occupancyRate;
      occupancyRateChange = data[monthIndex].percentageChange;
    }
  }

  return (
    <div className="statBox">
      <div className="statBoxContent">
        <div className="statBoxLeft">
          <div className="statBoxTitle">
            <SensorOccupiedOutlinedIcon sx={{ color: "#72BBC1" }} />
            <h5
              style={{
                display: "inline",
                margin: "0",
                color: "#07285e",
              }}
            >
              Occupancy Rate
            </h5>
          </div>
          <h1>{occupancyRate == 0 ? "" : occupancyRate}%</h1>
        </div>

        <div className="statBoxRight">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              width={600}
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
                dataKey="occupancyRate"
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
            <h3 style={{ color: occupancyRateChange < 0 ? "#AF2001" : "#086330", margin: "0" }}>{occupancyRateChange == 0 ? "" : occupancyRateChange}%</h3>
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

export default OccupancyStatBox;

import React from "react";
import SensorOccupiedOutlinedIcon from "@mui/icons-material/SensorOccupiedOutlined";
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

// const data = [
//   {
//     name: "Page A",
//     uv: 4000,
//     pv: 2400,
//     amt: 2400,
//   },
//   {
//     name: "Page B",
//     uv: 3000,
//     pv: 1398,
//     amt: 2210,
//   },
//   {
//     name: "Page C",
//     uv: 2000,
//     pv: 9800,
//     amt: 2290,
//   },
//   {
//     name: "Page D",
//     uv: 2780,
//     pv: 3908,
//     amt: 2000,
//   },
//   {
//     name: "Page E",
//     uv: 1890,
//     pv: 4800,
//     amt: 2181,
//   },
//   {
//     name: "Page F",
//     uv: 2390,
//     pv: 3800,
//     amt: 2500,
//   },
//   {
//     name: "Page G",
//     uv: 3490,
//     pv: 1000,
//     amt: 2100,
//   },
// ];

function OccupancyStatBox(props) {
  const data = props.occupancyList;

  if (data.length > 6) {
    data.splice(0, data.length - 6);
  }

  const month = props.month;
  let occupancyRate = 0;
  let occupancyRateChange = 0;

  if (data.length != 0) {
    const monthIndex = data.findIndex((item) => item.month === month);
    occupancyRate = data[monthIndex].occupancyRate;
    occupancyRateChange = data[monthIndex].percentageChange;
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

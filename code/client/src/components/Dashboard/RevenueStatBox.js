import React from "react";
import PaidOutlinedIcon from "@mui/icons-material/PaidOutlined";
import { LineChart, Line, Tooltip, ResponsiveContainer } from "recharts";
import "../../styles/dashboard.css";

function RevenueStatBox(props) {
  const data = props.revenueList;

  if (data.length > 6) {
    data.splice(0, data.length - 6);
  }

  const month = props.month;
  let revenue = 0;
  let revenuePercentageChange = 0;

  if (data && data.length !== 0) {
    const monthIndex = data.findIndex((item) => item.month === month);
    if(monthIndex !== -1) {
    revenue = data[monthIndex].revenue;
    revenuePercentageChange = data[monthIndex].percentage_change;// Transforming revenue values by halving them
    data.forEach(item => {
      item.revenueHalved = (parseFloat(item.revenue) / 2).toFixed(2); // The purpose of this is to ensure that the line chart is not too high
    });
    }
  }

  return (
    <div className="statBox">
      <div className="statBoxContent">
        <div className="statBoxLeft">
          <div className="statBoxTitle">
            <PaidOutlinedIcon sx={{ color: "#72BBC1" }} />
            <h5
              style={{
                display: "inline",
                margin: "0",
                color: "#07285e",
              }}
            >
              Total Revenue
            </h5>
          </div>
          <h1>£{revenue == 0 ? "" : revenue}</h1>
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
              {/* Disabled tooltip because we're using revenueHalved */}
              {/* <Tooltip
                contentStyle={{ background: "transparent", border: "none" }}
                labelStyle={{ display: "none" }}
              /> */}
              <Line
                type="monotone"
                dataKey="revenueHalved"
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
                color: revenuePercentageChange < 0 ? "#AF2001" : "#086330",
                margin: "0",
              }}
            >
              {revenuePercentageChange == 0 ? "" : revenuePercentageChange}%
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

export default RevenueStatBox;

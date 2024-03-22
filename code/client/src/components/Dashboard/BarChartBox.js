import React from "react";
import QueryStatsOutlinedIcon from "@mui/icons-material/QueryStatsOutlined";
import {
  BarChart,
  Bar,
  Rectangle,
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
//     name: "October",
//     Revenue: 4000,
//     Profit: 2400,
//   },
//   {
//     name: "November",
//     Revenue: 3000,
//     Profit: 1398,
//   },
//   {
//     name: "December",
//     Revenue: 9800,
//     Profit: 6000,
//   },
//   {
//     name: "January",
//     Revenue: 7500,
//     Profit: 3908,
//   },
//   {
//     name: "February",
//     Revenue: 9500,
//     Profit: 4800,
//   },
//   {
//     name: "March",
//     Revenue: 5600,
//     Profit: 3800,
//   },
// ];

function BarChartBox(props) {
  let data = props.revenueList;

  if (data.length > 6) {
    data.splice(0, data.length - 6);
  }

  if (data.length != 0) {
    data = data.map((item) => ({
      name: getMonthName(item.month),
      revenue: parseFloat(item.revenue),
      profit: parseFloat(item.revenue) * 0.5, // 50% of revenue
    }));
  }

  function getMonthName(monthString) {
    const [year, month] = monthString.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleString("en-US", { month: "long" });
  }

  return (
    <div style={{ height: "100%" }}>
      <div className="barChartContent">
        <div className="barChartBoxTitle">
          <QueryStatsOutlinedIcon sx={{ color: "#72BBC1" }} />
          <h5
            style={{
              display: "inline",
              margin: "0",
              color: "#07285e",
              fontSize: "18px",
            }}
          >
            Financial Statistics
          </h5>
        </div>
        <div className="barChart" style={{ flex: "3" }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              width={500}
              height={500}
              data={data}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <Tooltip
                cursor={{ fill: "none" }}
                labelStyle={{ display: "none" }}
              />
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="revenue"
                fill="#8884d8"
                activeBar={<Rectangle fill="#c4c2f0" stroke="blue" />}
              />
              <Bar
                dataKey="profit"
                fill="#82ca9d"
                activeBar={<Rectangle fill="#a9d1b8" stroke="green" />}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default BarChartBox;

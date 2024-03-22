import React from "react";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import {
  PieChart,
  Pie,
  Sector,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const data = [
  { name: "AirBnB", value: 400, color: "#0088FE" },
  { name: "Booking.com", value: 300, color: "#00C49F" },
  { name: "Shopify", value: 300, color: "#FFBB28" },
  { name: "CMS", value: 200, color: "#FF8042" },
];
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

function PieChartBox() {
  return (
    <div style={{ height: "100%" }}>
      <div className="pieChartContent">
        <div className="pieChartBoxTitle">
          <ShareOutlinedIcon sx={{ color: "#72BBC1" }} />
          <h5
            style={{
              display: "inline",
              margin: "0",
              color: "#07285e",
              fontSize: "18px",
            }}
          >
            Revenue Source
          </h5>
        </div>
        <div className="pieChart" style={{ flex: "3" }}>
          <ResponsiveContainer width="99%" height={300}>
            <PieChart>
              <Tooltip
                contentStyle={{ background: "white", borderRadius: "5px" }}
              />
              <Pie
                data={data}
                innerRadius={70}
                outerRadius={90}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="options">
          {data.map((item) => (
            <div className="option" key={item.name}>
              <div className="title">
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: "bold",
                    color: `${item.color}`,
                  }}
                >
                  {item.name}
                </span>
              </div>
              <span>£{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PieChartBox;

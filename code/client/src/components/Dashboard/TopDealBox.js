import React from "react";
import "../../styles/dashboard.css";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";

function TopDealBox(props) {

  const { topDealProp } = props;
  return (
    <div className="topDealBox">
      <div className="statBoxTitle">
        <RequestQuoteOutlinedIcon sx={{ color: "#72BBC1" }} />
        <h2
          style={{
            display: "inline",
            margin: "0",
            fontSize: "20px",
            color: "#07285e",
          }}
        >
          Top Deals
        </h2>
      </div>
      <div className="dealsList">
        {topDealProp.map((user) => (
          <div key={user.id} className="topDealDiv">
            <div className="userDiv">
              <span>{user.id}.</span>
              <div className="userRight">
                <div className="userTexts">
                  <span className="name">{user.name}</span>
                  <span className="email" style={{ fontSize: "12px" }}>
                    {user.email}
                  </span>
                </div>
                <span
                  className="amount"
                  style={{ fontWeight: "bold", color: "#086330" }}
                >
                  £{user.amount}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TopDealBox;

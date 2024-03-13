import React from "react";
import "../../styles/dashboard.css";

const topDealUsers = [
  {
    id: 1,
    name: "John Doe",
    email: "johnDoe@gmail.com",
    amount: "355.22",
  },
  {
    id: 2,
    name: "Jane Doe",
    email: "janeDoe@gmail.com",
    amount: "200.56",
  },
  {
    id: 3,
    name: "John Smith",
    email: "johnSmith@gmail.com",
    amount: "150.00",
  },
  {
    id: 4,
    name: "Jane Smith",
    email: "janeSmith@gmail.com",
    amount: "100.00",
  },
  {
    id: 5,
    name: "Michael Doe",
    email: "michaelDoe@gmail.com",
    amount: "1203.00",
  },
];

function TopDealBox() {
  return (
    <div className="topDealBox">
      <h2 style={{ margin: "0px", color: "#07285e" }}>Top Deals</h2>
      <div className="dealsList">
        {topDealUsers.map((user) => (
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

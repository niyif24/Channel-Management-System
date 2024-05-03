import app from "../index.js";
import db from "../config/db.js";
import request from "supertest";
import { expect } from "chai";

describe("API Endpoints", () => {
  it("should return status 200 and a message from /api/tests endpoint", async () => {
    const response = await request(app).get("/api/tests");
    expect(response.status).to.equal(200);
    expect(response.body.message).to.equal("Back-end Test Successful");
  });

  it("should return status 200 and list of all bookings", async () => {
    const response = await request(app).get("/api/bookings");

    expect(response.status).to.equal(200);
    expect(response.body).to.be.an("array").that.is.not.empty;

    const bookings = response.body[0];
    expect(bookings).to.have.property("booking_id");
    expect(bookings).to.have.property("guest_id");
    expect(bookings).to.have.property("date_booking_made");
    expect(bookings).to.have.property("channel");
    expect(bookings).to.have.property("total_price");
    expect(bookings).to.have.property("total_rooms_booked");
    expect(bookings).to.have.property("notes");
  });

  it("should return status 200 and revenue data", async () => {
    const response = await request(app).get("/api/dashboard/revenue");

    expect(response.status).to.equal(200);
    expect(response.body).to.be.an("array").that.is.not.empty;
    expect(response.body[0]).to.have.property("month");
    expect(response.body[0]).to.have.property("revenue");
    expect(response.body[0]).to.have.property("percentage_change");

  });

  it("should return status 200 and create a new room", async () => {
    const newRoom = {
      room_type_id: 3,
      hotel_id: 1,
      price_per_night: 50,
      room_status: "CLEANED",
      floor: 3,
    };

    const response = await request(app)
    .post('/api/rooms/create')
    .send(newRoom);

    expect(response.status).to.equal(200);
    expect(response.body).to.be.an('object');
    expect(response.body).to.have.property('message');
  });


  it("should return status 404 for non-existent endpoint", async () => {
    const response = await request(app).get("/non-existent");
    expect(response.status).to.equal(404);
  });
});

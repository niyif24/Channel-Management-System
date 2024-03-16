const db = require("../config/db");
const getCurrentDateTime = require("../lib/currentDateTime");

// TODO - Calculate totals for current month, previous month, last 6 months

// calculates occupancy rate for each month for the last 6 months
const occupancyRate = async (req, res) => {

    };

// calculates the number of bookings for each month for the last 6 months
const numberOfBookings = async (req, res) => {

}

// calculates the amount of revenue for each month for the last 6 months
const amountOfRevenue = async (req, res) => {

}

module.exports = {
    occupancyRate,
    numberOfBookings,
    amountOfRevenue,
};
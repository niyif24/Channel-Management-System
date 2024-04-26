const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser"); // For Form Posts
const dotenv = require("dotenv");
const db = require("./config/db");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const MongoDBStore = require('connect-mongodb-session')(session);

const mongoURI = 'mongodb+srv://REMOVED';

const store = new MongoDBStore({
  uri: mongoURI,
  collection: 'sessions'
});

// server setup 
const app = express();

dotenv.config();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
// const corsOptions = {
//   origin: ["http://localhost:3000", "https://team-29-project.vercel.app", "http://localhost"],
//   credential: true,
//   optionSuccessStatus: 200, // return status for success
// };
// app.use(cors(corsOptions));

// Set up Socket.io server (imported from webSocket.js)
const socketModule = require('./config/webSocket.js');
// Create an HTTP server， bind app to server
const http = require('http').Server(app);

// Initialize Socket.IO
socketModule.initializeSocket(http);
app.use(cookieParser());
app.use(
  session({
    key: "userId",
    secret: "REMOVED",
    resave: false,
    saveUninitialized: true,
    cookie: {
      secure: true,
      httpOnly: true,
      sameSite: 'none',
      expires: 60 * 60 * 4 * 1000, // expire in 4 hours
    },
    store: store
  })
);

app.use(function(req, res, next) {
  const allowedOrigins = ['http://localhost:3000', 'https://team-29-project.vercel.app', "http://localhost"];
  const origin = req.headers.origin;
  if (allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Credentials', 'true'); // Ensure this is set to true
  next();
});

const testsRoutes = require("./routes/tests");
const bookingsRoutes = require("./routes/bookings");
const reservationRoutes = require("./routes/reservations");
const roomRoutes = require("./routes/rooms");
const guestsRoutes = require("./routes/guests");
const dashboardRoutes = require("./routes/dashboard");
const loginRoutes = require("./routes/login");

// All APIs will receive the socket module
app.use((req, res, next) => {
  req.socketModule = socketModule; // Pass socket module to the controllers (whichever needs it)
  next();
});
app.use("/api/tests", testsRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/bookings", bookingsRoutes);
app.use("/api/guests", guestsRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/login", loginRoutes);


// Connect to the database
db.connect((err) => {
  if (err) {
    console.error("Error connecting to database: " + err.message);
    return;
  }
  console.log("Connected to the database");
});

// Listen for requests
http.listen(process.env.PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});

module.exports = app;

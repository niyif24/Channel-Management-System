const express = require("express");
const router = express.Router();

// Require controllers
const { loginImpl, getSession } = require("../controllers/login");

router.route("/").post(loginImpl);

router.route("/getSession").get(getSession);

module.exports = router;

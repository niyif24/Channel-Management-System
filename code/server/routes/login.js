const express = require("express");
const router = express.Router();

// Require controllers
const { loginImpl, getSession, logOutImpl } = require("../controllers/login");

router.route("/").post(loginImpl);

router.route("/getSession").get(getSession);

router.route("/logout").get(logOutImpl);

module.exports = router;

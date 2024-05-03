const express = require("express");
const router = express.Router();

const { getRequestTest } = require("../controllers/tests");

router.route("/").get(getRequestTest);

module.exports = router;

const db = require("../config/db");
const crypto = require('crypto');

/* Example passwords removed */
const loginImpl = (req, res) => {
  const { username, password } = req.body;

  // using SHA256 (32-byte) hashing algorithm
  const passwordHash = crypto.createHash('sha256');
  passwordHash.update(password); // applying hash to password

  // generate the hashed value as a hexadecimal string
  const hashedPassword = passwordHash.digest('hex');

  console.log(password)
  console.log(hashedPassword);

  const sql = "SELECT * FROM staff WHERE username = ? AND password = ?";
  db.query(sql, [username, hashedPassword], (err, result) => {
    if (err) {
      res.status(500).json({ message: err.message });
      return;
    }
    if (result.length === 0) {
      res.status(401).json({ message: "Invalid username or password" });
      return;
    }
    req.session.username = result[0].username;
    req.session.role = result[0].role;
    console.log(req.session);
    res.status(200).json({ message: "Login successful" });
  });
};

const getSession = (req, res) => {
  console.log(req.session);
  if (req.session.username && req.session.role) {
    res.status(200).json({
      loggedIn: true,
      username: req.session.username,
      role: req.session.role,
    });
  } else {
    res.status(401).json({ loggedIn: false, message: "Unauthorized" });
  }
};

const logOutImpl = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      res.status(500).json({ message: err.message });
      return;
    }
    res.status(200).json({ message: "Logged out" });
  });
};

module.exports = { loginImpl, getSession, logOutImpl };

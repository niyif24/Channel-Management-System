const db = require("../config/db");
const crypto = require('crypto');

const loginImpl = (req, res) => {
  const { username, password } = req.body;

  // Using the SHA256 hashing function
  const passwordHash = crypto.createHash('sha256');
  passwordHash.update(password);

  // Generate the hashed value as a hexadecimal string
  const hashedPassword = passwordHash.digest('hex')

  const sql = "SELECT * FROM staff WHERE username = ? AND passwordHash = ?";
  db.query(sql, [username, password], (err, result) => {
    if (err) {
      res.status(500).json({ message: err.message });
      return;
    }
    if (result.length === 0) {
      res.status(401).json({ message: "Invalid username or password" });
      return;
    }

    console.log(result)
    req.session.username = result[0].username;
    req.session.role = result[0].role;
    //console.log(req.session);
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

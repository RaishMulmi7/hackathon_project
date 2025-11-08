require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");
const bcrypt = require("bcryptjs");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files from ./public (put your index.html, login.html, signup.html, style.js, media etc there)
app.use(express.static(path.join(__dirname, "public")));

// MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "hackathon_db",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to MySQL database!");
});

/**
 * Signup route
 * Expects JSON: { first_name, last_name, email, password, phone }
 */
app.post("/signup", (req, res) => {
  const { first_name, last_name, email, password, phone } = req.body;

  if (!first_name || !last_name || !email || !password) {
    return res.status(400).json({ success: false, message: "Missing fields" });
  }

  // Check if user already exists
  const checkSql = "SELECT id FROM users WHERE email = ?";
  db.query(checkSql, [email], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "DB error", err });

    if (results.length > 0) {
      return res.status(409).json({ success: false, message: "Email already registered" });
    }

    // Hash password
    const saltRounds = 10;
    bcrypt.hash(password, saltRounds, (hashErr, hashedPassword) => {
      if (hashErr) return res.status(500).json({ success: false, message: "Hashing error" });

      const insertSql =
        "INSERT INTO users (first_name, last_name, email, password, phone) VALUES (?, ?, ?, ?, ?)";
      db.query(
        insertSql,
        [first_name, last_name, email, hashedPassword, phone || null],
        (insertErr, insertRes) => {
          if (insertErr) {
            console.error(insertErr);
            return res.status(500).json({ success: false, message: "DB insert error" });
          }
          return res.json({ success: true, message: "Account created" });
        }
      );
    });
  });
});

/**
 * Login route
 * Expects JSON: { email, password }
 */
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ success: false, message: "Missing fields" });

  const sql = "SELECT id, first_name, last_name, email, password FROM users WHERE email = ?";
  db.query(sql, [email], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "DB error" });

    if (results.length === 0) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const user = results[0];
    bcrypt.compare(password, user.password, (cmpErr, isMatch) => {
      if (cmpErr) return res.status(500).json({ success: false, message: "Server error" });

      if (!isMatch) {
        return res.status(401).json({ success: false, message: "Invalid email or password" });
      }

      // Logged in! For now we just return a success and basic user info.
      // (For production you should issue a JWT or session cookie.)
      return res.json({
        success: true,
        message: "Login successful",
        user: { id: user.id, first_name: user.first_name, last_name: user.last_name, email: user.email },
      });
    });
  });
});

// simple test route
app.get("/health", (req, res) => res.json({ ok: true }));

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

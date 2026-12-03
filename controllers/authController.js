
const pool = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER API
const register = async (req, res) => {
  const client = await pool.connect();

  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        message: "All fields are required!"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters!"
      });
    }

    // Check existing email
    const existingUser = await client.query(
      "SELECT id FROM users WHERE email = $1",
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({
        message: "Email already registered!"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Start transaction
    await client.query("BEGIN");

    // Insert into users table
    const userResult = await client.query(
      `INSERT INTO users (name, email, phone, password)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, phone`,
      [name, email, phone, hashedPassword]
    );

    const user = userResult.rows[0];

    // Insert into login table
    await client.query(
      `INSERT INTO login (user_id, email, password)
       VALUES ($1, $2, $3)`,
      [user.id, user.email, hashedPassword]
    );

    // Save both tables
    await client.query("COMMIT");

    res.status(201).json({
      message: "Registration Successfully!",
      user
    });

  } catch (error) {
    await client.query("ROLLBACK");

    console.error("Register Error:", error.message);

    res.status(500).json({
      message: "Registration Failed!"
    });

  } finally {
    client.release();
  }
};


// LOGIN API
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required!"
      });
    }

    // Get login details from login table
    const result = await pool.query(
      `SELECT 
         login.user_id,
         login.email,
         login.password,
         users.name,
         users.phone
       FROM login
       INNER JOIN users
       ON login.user_id = users.id
       WHERE login.email = $1`,
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        message: "Invalid Email or Password!"
      });
    }

    const user = result.rows[0];

    // Compare password
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid Email or Password!"
      });
    }

    // Generate JWT Token
    const token = jwt.sign(
      {
        id: user.user_id,
        email: user.email
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d"
      }
    );

    res.status(200).json({
      message: "Login Successfully!",
      token,
      user: {
        id: user.user_id,
        name: user.name,
        email: user.email,
        phone: user.phone
      }
    });

  } catch (error) {
    console.error("Login Error:", error.message);

    res.status(500).json({
      message: "Login Failed!"
    });
  }
};

module.exports = { register, login };

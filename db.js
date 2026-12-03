
require("dotenv").config();

const { Pool } = require("pg");

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

pool.connect((err, client, release) => {
  if (err) {
    console.error("PostgreSQL Connection Failed:", err.message);
  } else {
    console.log("PostgreSQL Connected Successfully!");
    release();
  }
});

module.exports = pool;

const mysql = require("mysql2");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.MYSQLHOST,
  port: process.env.MYSQLPORT,
  user: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD,
  database: process.env.MYSQL_DATABASE,
});

pool.getConnection((err, connection) => {
  if (err) {
    console.error("❌ Database Connection Error:", err);
  } else {
    console.log("✅ Database Connected Successfully");
    connection.release();
  }
});

module.exports = pool.promise();
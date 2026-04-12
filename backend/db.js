const mysql = require("mysql2");

const db = mysql.createConnection({
  host: process.env.mysql.railway.internal,
  user: process.env.root,
  password: process.env.GssxpWQKdSnlwKWYXScDRFLnAYYUZyVl,
  database: process.env.railway,
  port: process.env.DB_PORT
});

db.connect(err => {
  if (err) console.log("DB Error:", err);
  else console.log("MySQL Connected 🚀");
});

module.exports = db;
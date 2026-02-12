const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",   // must be empty for XAMPP
  database: "scalable_api",
});

module.exports = db.promise();


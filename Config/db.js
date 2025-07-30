const { Pool } = require("pg");

const pool = new Pool({
  user: "login",
  password: "login",
  host: "localhost",
  port: 5432,
  database: "login",
});
module.exports = pool;

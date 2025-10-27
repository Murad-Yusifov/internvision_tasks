import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();
const { Pool } = pkg;

export const pool = new Pool({
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  port: process.env.PGPORT,
});

pool.connect()
  .then(() => console.log("✅ PostgreSQL connected"))
  .catch(err => console.error("❌ Connection failed:", err.message));



// import mysql from "mysql2";
// import { configDotenv } from "dotenv";

// configDotenv();

// const DB_PASSWORD = process.env.PASSWORD;

// const db_connect = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   database: "product",
//   password: DB_PASSWORD,
// });

// db_connect.connect((err) => {
//   if (err) {
//     console.log(err);
//   }
//   console.log("db run");
// });

// export default db_connect;


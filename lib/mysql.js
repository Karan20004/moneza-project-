import mysql from "mysql2/promise";

const db = mysql.createPool({

  host: "localhost",

  user: "root",

  password: "3383",

  database: "moneza",

});

export default db;
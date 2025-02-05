const express = require("express");
const app = express();
const mysql = require("mysql2");

// Middleware which intercept JSON data
app.use(express.json());

const conn = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "mydb",
    port: 3306,
});

conn.connect((err) => {
    if (err) {
        console.log("Error connecting to database", err);
        return;
    }
    console.log("Connection to database established");
});

module.exports = app;

const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();

// Middleware which intercept JSON data
app.use(express.json());

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.log("Error connecting to MongoDB", err);
    });

// Routes imports
const UserRoutes = require("./routes/user");

app.use("/api/user", UserRoutes);

module.exports = app;

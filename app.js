const express = require("express");
const app = express();

// Middleware which intercept JSON data
app.use(express.json());

// Routes imports
const UserRoutes = require("./routes/user");

app.use("/api/user", UserRoutes);

module.exports = app;

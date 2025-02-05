const express = require("express");
const app = express();

// Middleware which intercept JSON data
app.use(express.json());

app.use("/", (req, res) => {
    res.json({
        message: "Hello, World!",
    });
});

module.exports = app;

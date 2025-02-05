const conn = require("../config/mysql");

exports.getAllUsers = (req, res) => {
    conn.query("SELECT * FROM user", (err, result) => {
        if (err) {
            res.status(500).send("Error retrieving data from database");
            return;
        }
        res.status(201).json({ message: "OK", data: result });
    });
};

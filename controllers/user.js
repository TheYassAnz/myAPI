const conn = require("../config/mysql");
const bcrypt = require("bcrypt");

exports.getAllUsers = (req, res) => {
    conn.query("SELECT * FROM user", (err, result) => {
        if (err) {
            res.status(500).send("Error retrieving data from database");
            return;
        }
        res.status(201).json({ message: "OK", data: result });
    });
};

exports.createOneUser = (req, res) => {
    var query = `INSERT INTO user (username, pseudo, email, password, created_at) VALUES (?, ?, ?, ?, ?)`;

    var User = {
        id: req.body.id,
        username: req.body.username,
        pseudo: req.body.pseudo,
        email: req.body.email,
        // hash the password
        password: req.body.password,
        createdAt: new Date(),
        updatedAt: new Date(),
    };

    conn.query(
        query,
        [User.username, User.pseudo, User.email, User.password, User.createdAt],
        (err, result) => {
            if (err) {
                switch (err.code) {
                    case "ER_DUP_ENTRY":
                        res.status(409).json({
                            message: "User already exists",
                        });
                        return;
                    default:
                        res.status(500).json({
                            message: "Error saving user",
                        });
                        return;
                }
            }
            res.status(201).json({ message: "OK", data: result });
        },
    );
};

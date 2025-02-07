const bcrypt = require("bcrypt");
const User = require("../models/user");

exports.createOneUser = (req, res, next) => {
    const hash = bcrypt.hashSync(req.body.password, 10);
    const user = new User({
        username: req.body.username,
        pseudo: req.body.pseudo,
        email: req.body.email,
        password: hash,
    });
    user.save()
        .then(() => {
            res.status(201).json({
                message: "Ok",
                data: user,
            });
        })
        .catch((error) => {
            res.status(400).json({
                message: "Bad request",
                code: error.name,
                data: error,
            });
        });
};

exports.findAllUsers = (req, res, next) => {
    User.find()
        .then((users) => {
            res.status(201).json({
                message: "Ok",
                data: users,
            });
        })
        .catch((error) => {
            res.status(400).json({
                message: "Bad request",
                code: error.name,
                data: error,
            });
        });
};

const bcrypt = require("bcrypt");
const User = require("../models/user");

const projection = "-password -__v";

exports.createOneUser = (req, res, next) => {
    const hash = bcrypt.hashSync(req.body.password, 10);
    const user = new User({
        username: req.body.username,
        pseudo: req.body.pseudo,
        email: req.body.email,
        password: hash,
    });
    user.save()
        .then((savedUser) => {
            // Remove password and __v from the user object
            savedUser = savedUser.toObject();
            delete savedUser.password;
            delete savedUser.__v;
            res.status(201).json({
                message: "Ok",
                data: savedUser,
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
    User.find({}, projection)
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

exports.deleteOneUser = (req, res) => {
    User.deleteOne({ _id: req.params.id })
        .then((result) => {
            if (result.deletedCount === 1) {
                res.status(204).end();
            } else {
                res.status(400).json({
                    message: "Bad request",
                    data: result,
                });
            }
        })
        .catch((error) => {
            res.status(400).json({
                message: "Bad request",
                code: error.name,
                data: error,
            });
        });
};

exports.findOneUser = (req, res) => {
    User.findOne({ _id: req.params.id }, projection)
        .then((user) => {
            res.status(200).json({
                message: "OK",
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

exports.updateOneUser = (req, res) => {
    User.updateOne({ _id: req.params.id }, req.body)
        .then((result) => {
            if (result.modifiedCount === 1) {
                res.status(200).json({
                    message: "OK",
                    data: req.body,
                });
            } else {
                res.status(400).json({
                    message: "Bad request",
                    data: result,
                });
            }
        })
        .catch((error) => {
            res.status(400).json({
                message: "Bad request",
                code: error.name,
                data: error,
            });
        });
};

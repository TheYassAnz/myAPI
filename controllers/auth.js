const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const User = require("../models/user");
const Token = require("../models/token");

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

exports.authenticate = (req, res) => {
    if (!req.body.login || !req.body.password) {
        return res.status(400).json({
            message: "Bad Request",
            code: "MISSING_FIELDS",
            data: ["Login and password are required"],
        });
    }

    User.findOne({ username: req.body.login })
        .then((user) => {
            if (!user) {
                return res.status(401).json({
                    message: "Unauthorized",
                });
            }

            bcrypt
                .compare(req.body.password, user.password)
                .then((valid) => {
                    if (!valid) {
                        return res.status(401).json({
                            message: "Unauthorized",
                        });
                    }

                    const token = jwt.sign({ userId: user._id }, JWT_SECRET, {
                        expiresIn: "24h",
                    });

                    const newToken = new Token({
                        token: token,
                        user: user._id,
                    });

                    newToken
                        .save()
                        .then(() => {
                            res.status(201).json({
                                message: "OK",
                                data: token,
                            });
                        })
                        .catch(() =>
                            res.status(500).json({
                                message: "Internal Server Error",
                            }),
                        );
                })
                .catch(() =>
                    res.status(500).json({
                        message: "Internal Server Error",
                    }),
                );
        })
        .catch(() =>
            res.status(500).json({
                message: "Internal Server Error",
            }),
        );
};

exports.auth = async (req, res, next) => {
    try {
        const token = req.headers.authorization.split(" ")[1];
        const decodedToken = jwt.verify(token, JWT_SECRET);

        const tokenDoc = await Token.findOne({
            token: token,
            expires_at: { $gt: new Date() },
        });

        if (!tokenDoc) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }

        req.auth = { userId: decodedToken.userId };
        next();
    } catch {
        return res.status(401).json({
            message: "Unauthorized",
        });
    }
};

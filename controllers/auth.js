const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const User = require("../models/user");
const Token = require("../models/token");

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

exports.authenticate = (req, res, next) => {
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
                    code: "WRONG_CREDENTIALS",
                    data: ["Login or password is incorrect"],
                });
            }
            bcrypt.compare(req.body.password, user.password, (err, result) => {
                if (err || !result) {
                    return res.status(401).json({
                        message: "Unauthorized",
                        code: "WRONG_CREDENTIALS",
                        data: ["Login or password is incorrect"],
                    });
                }
                const token = jwt.sign({ userId: user._id }, JWT_SECRET, {
                    expiresIn: "24h",
                });
                const tokenDoc = new Token({
                    token: token,
                    user: user._id,
                    expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000),
                });
                tokenDoc
                    .save()
                    .then(() => {
                        return res.status(200).json({
                            message: "Ok",
                            data: token,
                        });
                    })
                    .catch((error) => {
                        return res.status(400).json({
                            message: "Bad Request",
                            code: error.name,
                            data: error,
                        });
                    });
            });
        })
        .catch((error) => {
            return res.status(400).json({
                message: "Bad Request",
                code: error.name,
                data: error,
            });
        });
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

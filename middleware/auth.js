const Token = require("../models/token");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const auth = (req, res, next) => {
    try {
        if (!req.headers.authorization) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }
        const token = req.headers.authorization.split(" ")[1];
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        Token.findOne({ token: token })
            .then((token) => {
                if (token.user.toString() !== decodedToken.userId) {
                    return res.status(401).json({
                        message: "Unauthorized",
                    });
                }
                req.auth = { userId: decodedToken.userId };
                next();
            })
            .catch(() => {
                return res.status(401).json({
                    message: "Unauthorized",
                });
            });
    } catch (error) {
        return res.status(401).json({
            message: "Unauthorized",
        });
    }
};

module.exports = auth;

const User = require("../models/user");

const authMiddleware = (req, res, next) => {
    try {
        if (!req.headers.authorization) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }
        const token = req.headers.authorization;
        User.findOne({ token: token })
            .then((user) => {
                if (!user) {
                    return res.status(401).json({
                        message: "Unauthorized",
                    });
                }
                req.auth = { userId: user._id };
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

module.exports = authMiddleware;

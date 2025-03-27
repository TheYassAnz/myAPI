const Comment = require("../models/comment");
const Video = require("../models/video");
const User = require("../models/user");

exports.createOneComment = (req, res, next) => {
    const comment = new Comment({
        body: req.body.body,
        user: req.auth.userId,
        video: req.params.id,
    });
    comment
        .save()
        .then((result) => {
            res.status(201).json({
                message: "OK",
                data: result,
            });
        })
        .catch(() => {
            res.status(404).json({
                message: "Not found",
            });
        });
};

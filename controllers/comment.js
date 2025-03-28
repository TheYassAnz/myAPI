const Comment = require("../models/comment");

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

exports.getAllComments = (req, res, next) => {
    Comment.find({ video: req.params.id })
        .then((result) => {
            res.status(200).json({
                message: "OK",
                data: result,
            });
        })
        .catch(() => {
            res.status(401).json({
                message: "Not found",
            });
        });
};

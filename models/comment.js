const mongoose = require("mongoose");

const CommentModel = mongoose.Schema({
    body: { type: String, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    video: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Video",
        required: true,
    },
});

module.exports = mongoose.model("Comment", CommentModel);

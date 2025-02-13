const mongoose = require("mongoose");

const VideoFormatSchema = new mongoose.Schema({
    format: {
        type: String,
        required: true,
    },
    uri: {
        type: String,
        required: true,
    },
});

const VideoModel = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    source: {
        type: String,
        required: true,
    },
    duration: {
        type: Number,
        default: 0,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    created_at: {
        type: Date,
        default: Date.now,
    },
    enabled: {
        type: Boolean,
        default: true,
    },
    formats: [VideoFormatSchema],
});

module.exports = mongoose.model("Video", VideoModel);

const mongoose = require("mongoose");

const UserModel = mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        match: [/^[a-zA-Z0-9_-]+$/, "Please enter a valid username"],
    },
    pseudo: { type: String, required: true },
    email: {
        type: String,
        required: true,
        match: [
            /^[a-zA-Z0-9]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            "Please enter a valid email",
        ],
    },
    created_at: { type: Date, default: Date.now },
    password: { type: String, required: true },
    token: { type: String }
});

module.exports = mongoose.model("User", UserModel);

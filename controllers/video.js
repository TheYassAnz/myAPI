const Video = require("../models/video");
const path = require("path");
const fs = require("fs");

exports.createVideo = async (req, res) => {
    try {
        if (req.auth.userId !== req.params.id) {
            return res.status(403).json({
                message: "Forbidden",
                code: "UNAUTHORIZED_ACTION",
                data: ["You can only upload videos for your own account"],
            });
        }

        if (!req.files || !req.files.source) {
            return res.status(400).json({
                message: "Bad Request",
                code: "MISSING_FILE",
                data: ["Video file is required"],
            });
        }

        if (!req.body.name) {
            return res.status(400).json({
                message: "Bad Request",
                code: "MISSING_FIELDS",
                data: ["Name is required"],
            });
        }

        const file = req.files.source;
        const fileName = `${Date.now()}_${file.name}`;
        const uploadPath = path.join(__dirname, "../public/videos", fileName);

        if (!fs.existsSync(path.join(__dirname, "../public/videos"))) {
            fs.mkdirSync(path.join(__dirname, "../public/videos"), {
                recursive: true,
            });
        }

        await file.mv(uploadPath);

        const video = new Video({
            name: req.body.name,
            source: `/videos/${fileName}`,
            user: req.auth.userId,
        });

        const savedVideo = await video.save();

        res.status(201).json({
            message: "OK",
            data: savedVideo,
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

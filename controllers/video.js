const Video = require("../models/video");
const User = require("../models/user");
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

        const user = await User.findById(req.auth.userId);
        if (!user) {
            return res.status(404).json({
                message: "Not Found",
                code: "USER_NOT_FOUND",
                data: ["User does not exist"],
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

exports.listVideos = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const perPage = parseInt(req.query.perPage) || 10;
        const skip = (page - 1) * perPage;

        let filter = { enabled: true };
        if (req.query.name) {
            filter.name = new RegExp(req.query.name, "i");
        }
        if (req.query.user) {
            filter.user = req.query.user;
        }
        if (req.query.duration) {
            filter.duration = parseInt(req.query.duration);
        }

        const total = await Video.countDocuments(filter);

        const videos = await Video.find(filter)
            .skip(skip)
            .limit(perPage)
            .populate("user", "username pseudo -_id")
            .select("-__v")
            .exec();

        res.status(200).json({
            message: "OK",
            data: videos,
            pager: {
                current: page,
                total: Math.ceil(total / perPage),
            },
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

exports.listVideosByUser = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const perPage = parseInt(req.query.perPage) || 10;
        const skip = (page - 1) * perPage;

        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({
                message: "Not Found",
                code: "USER_NOT_FOUND",
                data: ["User does not exist"],
            });
        }

        let filter = {
            enabled: true,
            user: req.params.id,
        };

        if (req.query.name) {
            filter.name = new RegExp(req.query.name, "i");
        }
        if (req.query.duration) {
            filter.duration = parseInt(req.query.duration);
        }

        const total = await Video.countDocuments(filter);

        const videos = await Video.find(filter)
            .skip(skip)
            .limit(perPage)
            .populate("user", "username pseudo -_id")
            .select("-__v")
            .exec();

        res.status(200).json({
            message: "OK",
            data: videos,
            pager: {
                current: page,
                total: Math.ceil(total / perPage),
            },
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

exports.addVideoFormat = async (req, res) => {
    try {
        if (!req.body.format || !req.body.file) {
            return res.status(400).json({
                message: "Bad Request",
                code: "MISSING_FIELDS",
                data: ["Format and file are required"],
            });
        }

        const video = await Video.findById(req.params.id);
        if (!video) {
            return res.status(404).json({
                message: "Not Found",
                code: "VIDEO_NOT_FOUND",
                data: ["Video does not exist"],
            });
        }

        video.formats = video.formats || [];
        video.formats.push({
            format: req.body.format,
            uri: req.body.file,
        });

        const updatedVideo = await video.save();

        res.status(200).json({
            message: "OK",
            data: updatedVideo,
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

exports.updateVideo = async (req, res) => {
    try {
        const video = await Video.findById(req.params.id);
        if (!video) {
            return res.status(404).json({
                message: "Not Found",
                code: "VIDEO_NOT_FOUND",
                data: ["Video does not exist"],
            });
        }

        if (video.user.toString() !== req.auth.userId) {
            return res.status(403).json({
                message: "Forbidden",
                code: "UNAUTHORIZED_ACTION",
                data: ["You can only update your own videos"],
            });
        }

        const updateData = {};
        if (req.body.name) updateData.name = req.body.name;
        if (req.body.user) updateData.user = req.body.user;

        const updatedVideo = await Video.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true },
        ).populate("user", "username pseudo -_id");

        res.status(200).json({
            message: "OK",
            data: updatedVideo,
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

exports.deleteVideo = async (req, res) => {
    try {
        const video = await Video.findById(req.params.id);
        if (!video) {
            return res.status(404).json({
                message: "Not Found",
                code: "VIDEO_NOT_FOUND",
                data: ["Video does not exist"],
            });
        }

        if (video.user.toString() !== req.auth.userId) {
            return res.status(403).json({
                message: "Forbidden",
                code: "UNAUTHORIZED_ACTION",
                data: ["You can only delete your own videos"],
            });
        }

        const filePath = path.join(__dirname, "../public", video.source);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        if (video.formats && video.formats.length > 0) {
            video.formats.forEach((format) => {
                const formatPath = path.join(
                    __dirname,
                    "../public",
                    format.uri,
                );
                if (fs.existsSync(formatPath)) {
                    fs.unlinkSync(formatPath);
                }
            });
        }

        await Video.deleteOne({ _id: req.params.id });

        res.status(204).end();
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

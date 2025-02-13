const express = require("express");
const router = express.Router();
const videoCtrl = require("../controllers/video");
const authMiddleware = require("../middleware/auth.middleware");
const fileUpload = require("express-fileupload");

router.post("/user/:id/video", 
    authMiddleware, 
    fileUpload(),
    videoCtrl.createVideo
);

module.exports = router;
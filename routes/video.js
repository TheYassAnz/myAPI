const express = require("express");
const router = express.Router();
const videoCtrl = require("../controllers/video");
const auth = require("../middleware/auth");
const fileUpload = require("express-fileupload");

router.post("/user/:id/video", auth, fileUpload(), videoCtrl.createVideo);
router.get("/videos", videoCtrl.listVideos);
router.patch("/video/:id", videoCtrl.addVideoFormat);

module.exports = router;
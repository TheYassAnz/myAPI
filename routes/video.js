const express = require("express");
const router = express.Router();
const videoCtrl = require("../controllers/video");
const commentCtrl = require("../controllers/comment");
const auth = require("../middleware/auth");

router.get("", videoCtrl.listVideos);
router.patch("/:id", videoCtrl.addVideoFormat);
router.put("/:id", auth, videoCtrl.updateVideo);
router.delete("/:id", auth, videoCtrl.deleteVideo);
router.post("/:id/comment", auth, commentCtrl.createOneComment);

module.exports = router;

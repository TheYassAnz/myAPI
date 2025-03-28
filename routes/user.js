const express = require("express");
const router = express.Router();
const userCtrl = require("../controllers/user");
const videoCtrl = require("../controllers/video");

const auth = require("../middleware/auth");

const fileUpload = require("express-fileupload");

// Video creation
router.post("/:id/video", auth, fileUpload(), videoCtrl.createVideo);
router.get("/:id/videos", videoCtrl.listVideosByUser);

router.post("/", userCtrl.createOneUser);
router.get("", userCtrl.findAllUsers);
router.delete("/:id?", auth, userCtrl.deleteOneUser);
router.get("/:id?", auth, userCtrl.findOneUser);
router.put("/:id?", auth, userCtrl.updateOneUser);

module.exports = router;

const express = require("express");
const router = express.Router();
const userCtrl = require("../controllers/user");

const auth = require("../middleware/auth");

router.post("/", userCtrl.createOneUser);
router.get("", userCtrl.findAllUsers);
router.delete("/:id?", auth, userCtrl.deleteOneUser);
router.get("/:id?", auth, userCtrl.findOneUser);
router.put("/:id?", auth, userCtrl.updateOneUser);

module.exports = router;

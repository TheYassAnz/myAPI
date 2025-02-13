const express = require("express");
const router = express.Router();
const userCtrl = require("../controllers/user");

const auth = require("../middleware/auth");

router.post("/", userCtrl.createOneUser);
router.get("", auth, userCtrl.findAllUsers);
router.delete("/:id?", userCtrl.deleteOneUser);
router.get("/:id?", userCtrl.findOneUser);
router.put("/:id?", userCtrl.updateOneUser);

module.exports = router;

const express = require("express");
const router = express.Router();
const userCtrl = require("../controllers/user");
const authCtrl = require("../controllers/auth");

router.post("/", userCtrl.createOneUser);
router.get("", userCtrl.findAllUsers);
router.delete("/:id?", userCtrl.deleteOneUser);
router.get("/:id?", userCtrl.findOneUser);
router.put("/:id?", userCtrl.updateOneUser);

module.exports = router;

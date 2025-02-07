const express = require("express");
const router = express.Router();
const userCtrl = require("../controllers/user");
const authCtrl = require("../controllers/auth");

router.post("/auth", authCtrl.authenticate);
router.post("", userCtrl.createOneUser);
router.get("", userCtrl.findAllUsers);
router.delete("/:id?", userCtrl.deleteOneUser);

module.exports = router;

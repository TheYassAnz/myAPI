const express = require("express");

const router = express.Router();

const userCtrl = require("../controllers/user");

router.post("", userCtrl.createOneUser);
router.get("", userCtrl.findAllUsers);
router.delete("/:id?", userCtrl.deleteOneUser);
router.get("/:id?", userCtrl.findOneUser);

module.exports = router;

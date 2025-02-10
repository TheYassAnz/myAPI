const express = require("express");
const router = express.Router();
const userCtrl = require("../controllers/user");
const authCtrl = require("../controllers/auth");

// Public routes
router.post("/signup", userCtrl.createOneUser);
router.post("/login", authCtrl.login);

// Protected routes
router.get("", authCtrl.auth, userCtrl.findAllUsers);
router.delete("/:id?", userCtrl.deleteOneUser);
router.get("/:id?", userCtrl.findOneUser);

module.exports = router;

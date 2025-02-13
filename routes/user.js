const express = require("express");
const router = express.Router();
const userCtrl = require("../controllers/user");
const authCtrl = require("../controllers/auth");
const authMiddleware = require("../middleware/auth.middleware");

// PUBLIC ROUTES
router.post("/auth", authCtrl.authenticate);
router.post("", userCtrl.createOneUser);

// PRIVATE ROUTES
router.get("", userCtrl.findAllUsers);
router.delete("/:id?", authMiddleware, userCtrl.deleteOneUser);

module.exports = router;

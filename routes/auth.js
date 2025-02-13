const express = require("express");
const router = express.Router();

const authCtrl = require("../controllers/auth");

router.post("/", authCtrl.authenticate);

module.exports = router;

const express = require("express");
const authController = require("../controllers/auth.controller")

const router = express.Router();

// POST register api
router.post("/register", authController.registerUser)


module.exports = router;

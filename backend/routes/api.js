const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  handleRegister,
  handleLogin,
  handleGetUsers,
  handleGetAccount,
} = require("../controllers/userController");

// Public routes
router.post("/register", handleRegister);
router.post("/login", handleLogin);

// Protected routes
router.get("/user", auth, handleGetUsers);
router.get("/account", auth, handleGetAccount);

module.exports = router;

const express = require('express');
const { register, login, refreshToken, logout } = require('../controllers/authController');
const { authenticateJWT } = require('../middleware/auth');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refreshToken);
router.post('/logout', authenticateJWT, logout); // Logout might require authentication to invalidate refresh tokens if stored server-side

module.exports = router;

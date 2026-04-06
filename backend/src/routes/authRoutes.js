const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const dashboardController = require('../controllers/dashboardController');

router.post('/auth/login', authController.login.bind(authController));

// Rota protegida de teste
router.get('/dashboard', authMiddleware, dashboardController.get.bind(dashboardController));

module.exports = router;

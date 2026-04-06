const express = require('express');
const router = express.Router();
const userRoutes = require('./userRoutes');
const authRoutes = require('./authRoutes');
const marketRoutes = require('./marketRoutes');

router.use('/api', userRoutes);
router.use('/api', authRoutes);
router.use('/api/market', marketRoutes);

module.exports = router;

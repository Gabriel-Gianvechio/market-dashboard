const express = require('express');
const router = express.Router();
const marketController = require('../controllers/marketController');

router.get('/emergentes', marketController.list('emergentes'));
router.get('/emergentes/latest', marketController.latest('emergentes'));

router.get('/vix', marketController.list('vix'));
router.get('/vix/latest', marketController.latest('vix'));

router.get('/futuros', marketController.list('futuros'));
router.get('/futuros/latest', marketController.latest('futuros'));

module.exports = router;

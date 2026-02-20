const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const { getDashboard, getBalance, getCredits } = require('../controllers/userController');

const router = express.Router();

router.get('/dashboard', authMiddleware, getDashboard);
router.get('/balance', authMiddleware, getBalance);
router.get('/credits', authMiddleware, getCredits);

module.exports = router;

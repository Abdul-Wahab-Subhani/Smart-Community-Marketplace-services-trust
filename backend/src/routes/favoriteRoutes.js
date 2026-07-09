const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/favoriteController');
const { protect } = require('../middlewares/auth');

router.get('/', protect, ctrl.listMyFavorites);
router.post('/toggle', protect, ctrl.toggleFavorite);

module.exports = router;

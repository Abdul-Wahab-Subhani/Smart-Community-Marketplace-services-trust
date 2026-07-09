const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productController');
const { protect, optionalAuth } = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const upload = require('../middlewares/upload');
const { productRules } = require('../validators/productValidators');

router.get('/', optionalAuth, ctrl.listProducts);
router.get('/:id', optionalAuth, ctrl.getProduct);
router.post('/', protect, upload.array('images', 6), productRules, validate, ctrl.createProduct);
router.put('/:id', protect, upload.array('images', 6), ctrl.updateProduct);
router.delete('/:id', protect, ctrl.deleteProduct);

module.exports = router;

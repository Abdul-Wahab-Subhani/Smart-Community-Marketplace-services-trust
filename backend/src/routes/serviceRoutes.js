const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/serviceController');
const { protect, optionalAuth } = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const upload = require('../middlewares/upload');
const { serviceRules } = require('../validators/serviceValidators');

router.get('/', optionalAuth, ctrl.listServices);
router.get('/:id', optionalAuth, ctrl.getService);
router.post('/', protect, upload.array('portfolioImages', 6), serviceRules, validate, ctrl.createService);
router.put('/:id', protect, upload.array('portfolioImages', 6), ctrl.updateService);
router.delete('/:id', protect, ctrl.deleteService);

module.exports = router;

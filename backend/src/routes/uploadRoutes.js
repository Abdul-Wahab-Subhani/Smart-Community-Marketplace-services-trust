const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/uploadController');
const { protect } = require('../middlewares/auth');
const upload = require('../middlewares/upload');

router.post('/', protect, upload.single('file'), ctrl.uploadSingle);

module.exports = router;

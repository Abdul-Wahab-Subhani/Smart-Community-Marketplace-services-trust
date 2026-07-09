const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/auth');

router.use(protect, authorize('admin'));

router.get('/stats', ctrl.getStats);

router.get('/users', ctrl.listUsers);
router.patch('/users/:id/suspend', ctrl.suspendUser);
router.delete('/users/:id', ctrl.deleteUser);

router.get('/listings/pending', ctrl.listPendingListings);
router.get('/listings', ctrl.listAllListings);
router.patch('/listings/:type/:id/approve', ctrl.approveListingHandler);
router.patch('/listings/:type/:id/reject', ctrl.rejectListingHandler);
router.patch('/listings/:type/:id/remove', ctrl.removeListingHandler);

router.get('/reports', ctrl.listReports);
router.patch('/reports/:id', ctrl.resolveReport);

module.exports = router;

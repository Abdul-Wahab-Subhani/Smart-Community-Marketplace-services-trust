const { LISTING_STATUS, NOTIFICATION_TYPES } = require('../config/constants');
const { createNotification } = require('./notificationService');

// Shared moderation logic used by the admin controller for both
// Product and Service listings (they share the same status workflow).
const approveListing = async (Model, listingId, ownerField) => {
  const listing = await Model.findById(listingId);
  if (!listing) return null;
  listing.status = LISTING_STATUS.ACTIVE;
  listing.rejectionReason = '';
  await listing.save();

  await createNotification({
    userId: listing[ownerField],
    type: NOTIFICATION_TYPES.LISTING_APPROVED,
    message: `Your listing "${listing.title}" has been approved`,
    link: `/products/${listing._id}`,
  });
  return listing;
};

const rejectListing = async (Model, listingId, ownerField, reason) => {
  const listing = await Model.findById(listingId);
  if (!listing) return null;
  listing.status = LISTING_STATUS.REJECTED;
  listing.rejectionReason = reason || 'Did not meet platform guidelines';
  await listing.save();

  await createNotification({
    userId: listing[ownerField],
    type: NOTIFICATION_TYPES.LISTING_REJECTED,
    message: `Your listing "${listing.title}" was rejected: ${listing.rejectionReason}`,
    link: `/products/${listing._id}`,
  });
  return listing;
};

module.exports = { approveListing, rejectListing };

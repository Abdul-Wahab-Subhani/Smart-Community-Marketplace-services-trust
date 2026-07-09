module.exports = {
  ROLES: {
    USER: 'user',
    ADMIN: 'admin',
  },
  LISTING_STATUS: {
    PENDING: 'pending',
    ACTIVE: 'active',
    REJECTED: 'rejected',
    REMOVED: 'removed',
  },
  BOOKING_STATUS: {
    PENDING: 'pending',
    ACCEPTED: 'accepted',
    REJECTED: 'rejected',
    CANCELLED: 'cancelled',
    COMPLETED: 'completed',
  },
  PRODUCT_CATEGORIES: [
    'Electronics', 'Furniture', 'Clothing', 'Books', 'Home & Garden',
    'Sports & Outdoors', 'Toys & Games', 'Vehicles', 'Groceries', 'Other',
  ],
  SERVICE_CATEGORIES: [
    'Graphic Designing', 'Web Development', 'Photography', 'Home Services',
    'Tutoring', 'Content Writing', 'Digital Marketing', 'Video Editing', 'Other',
  ],
  NOTIFICATION_TYPES: {
    BOOKING_REQUEST: 'booking_request',
    BOOKING_STATUS: 'booking_status',
    NEW_MESSAGE: 'new_message',
    NEW_REVIEW: 'new_review',
    LISTING_APPROVED: 'listing_approved',
    LISTING_REJECTED: 'listing_rejected',
    ACCOUNT_SUSPENDED: 'account_suspended',
  },
  TARGET_TYPES: {
    PRODUCT: 'Product',
    SERVICE: 'Service',
  },
};

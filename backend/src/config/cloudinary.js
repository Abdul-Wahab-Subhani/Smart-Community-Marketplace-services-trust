const cloudinary = require('cloudinary').v2;

/**
 * Configures the Cloudinary SDK from environment variables.
 * Returns `true` when all three credentials are present so callers
 * can decide whether to use cloud storage or fall back to local disk.
 */
const configureCloudinary = () => {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return false;
  }
  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
  });
  return true;
};

module.exports = { cloudinary, configureCloudinary };

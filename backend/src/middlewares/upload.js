const multer = require('multer');
const path = require('path');
const fs = require('fs');
const ApiError = require('../utils/ApiError');
const { configureCloudinary } = require('../config/cloudinary');

const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const maxSizeMb = Number(process.env.MAX_UPLOAD_SIZE_MB) || 5;

const fileFilter = (req, file, cb) => {
  if (allowedMimeTypes.includes(file.mimetype)) return cb(null, true);
  cb(new ApiError(400, 'Only image files (jpeg, png, webp, gif) are allowed'));
};

let storage;
let usingCloudinary = false;

// Use Cloudinary when credentials are configured, otherwise fall back to
// local disk storage so the app works in development without cloud setup.
try {
  const cloudinaryReady = configureCloudinary();
  if (cloudinaryReady) {
    const { CloudinaryStorage } = require('multer-storage-cloudinary');
    const { cloudinary } = require('../config/cloudinary');
    storage = new CloudinaryStorage({
      cloudinary,
      params: async (req, file) => ({
        folder: 'smart-community',
        allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
        transformation: [{ width: 1200, crop: 'limit', quality: 'auto' }],
        public_id: `${Date.now()}-${Math.round(Math.random() * 1e6)}`,
      }),
    });
    usingCloudinary = true;
    console.log('[upload] Using Cloudinary for file storage');
  }
} catch (err) {
  // CloudinaryStorage not available or config failed — fall through to disk
}

if (!usingCloudinary) {
  const uploadDir = path.join(process.cwd(), process.env.UPLOAD_DIR || 'uploads');
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
    },
  });
  console.log('[upload] Using local disk storage (set CLOUDINARY_* env vars to enable cloud uploads)');
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: maxSizeMb * 1024 * 1024 },
});

/**
 * Returns the public URL for an uploaded file.
 * - Cloudinary: req.file.path is the full https://… URL returned by the SDK.
 * - Local disk:  req.file.filename is the bare filename; we prepend /uploads/.
 */
const getFileUrl = (file) => {
  if (!file) return '';
  // Cloudinary storage sets .path to the secure URL
  if (usingCloudinary) return file.path;
  return `/uploads/${file.filename}`;
};

module.exports = upload;
module.exports.getFileUrl = getFileUrl;
module.exports.usingCloudinary = () => usingCloudinary;

const asyncHandler = require('express-async-handler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');

// Generic single-image upload endpoint (e.g. for avatars) that returns a
// usable relative URL. Listing images are uploaded inline via their own
// create/update endpoints instead of this one.
const uploadSingle = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, 'No file uploaded');
  const { getFileUrl } = require('../middlewares/upload');
  return new ApiResponse(200, 'File uploaded', { url: getFileUrl(req.file) }).send(res);
});

module.exports = { uploadSingle };

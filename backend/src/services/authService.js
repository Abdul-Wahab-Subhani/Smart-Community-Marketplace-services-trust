const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const generateToken = require('../utils/generateToken');
const sendEmail = require('../utils/sendEmail');
const crypto = require('crypto');

const registerUser = async ({ name, email, password }) => {
  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(409, 'An account with this email already exists');

  const user = await User.create({ name, email, password });
  const token = generateToken(user._id);
  return { user: user.toSafeObject(), token };
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user) throw new ApiError(401, 'Invalid email or password');

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new ApiError(401, 'Invalid email or password');

  if (user.isSuspended) throw new ApiError(403, 'Your account has been suspended. Contact support for assistance.');

  const token = generateToken(user._id);
  return { user: user.toSafeObject(), token };
};

const forgotPassword = async (email) => {
  const user = await User.findOne({ email });
  // Do not reveal whether the email exists — respond the same way either way.
  if (!user) return;

  const rawToken = user.generateResetToken();
  await user.save();

  const resetUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/reset-password/${rawToken}`;
  await sendEmail({
    to: user.email,
    subject: 'Reset your Smart Community password',
    text: `You requested a password reset. Use this link within 1 hour: ${resetUrl}`,
    html: `<p>You requested a password reset.</p><p><a href="${resetUrl}">Click here to reset your password</a> (valid for 1 hour).</p>`,
  });
};

const resetPassword = async (rawToken, newPassword) => {
  const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');
  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() },
  }).select('+password');

  if (!user) throw new ApiError(400, 'Reset link is invalid or has expired');

  user.password = newPassword;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  const token = generateToken(user._id);
  return { user: user.toSafeObject(), token };
};

module.exports = { registerUser, loginUser, forgotPassword, resetPassword };

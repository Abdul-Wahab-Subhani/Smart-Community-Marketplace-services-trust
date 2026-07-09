const asyncHandler = require('express-async-handler');
const ApiResponse = require('../utils/ApiResponse');
const authService = require('../services/authService');
const User = require('../models/User');

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const { user, token } = await authService.registerUser({ name, email, password });
  return new ApiResponse(201, 'Registration successful', { user, token }).send(res);
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { user, token } = await authService.loginUser({ email, password });
  return new ApiResponse(200, 'Login successful', { user, token }).send(res);
});

const logout = asyncHandler(async (req, res) => {
  // Stateless JWT — logout is handled client-side by discarding the token.
  return new ApiResponse(200, 'Logged out successfully').send(res);
});

const getMe = asyncHandler(async (req, res) => {
  return new ApiResponse(200, 'Current user fetched', { user: req.user }).send(res);
});

const forgotPassword = asyncHandler(async (req, res) => {
  await authService.forgotPassword(req.body.email);
  return new ApiResponse(200, 'If that email exists, a reset link has been sent').send(res);
});

const resetPassword = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;
  const { user, token: authToken } = await authService.resetPassword(token, password);
  return new ApiResponse(200, 'Password reset successful', { user, token: authToken }).send(res);
});

module.exports = { register, login, logout, getMe, forgotPassword, resetPassword };

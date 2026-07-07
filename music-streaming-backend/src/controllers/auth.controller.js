const asyncHandler = require("../utils/asyncHandler");

const ApiResponse = require("../utils/ApiResponse");

const {
  registerUser,
  loginUser,
  forgotPassword,
  resetPassword,
  refreshAccessToken,
  logoutUser,
  googleLogin,
  getCurrentUser,
} = require("../services/auth.service");

/*
====================================
Cookie Options
====================================
*/

const cookieOptions = {
  httpOnly: true,

  secure: process.env.NODE_ENV === "production",

  sameSite: "lax",
};

/*
====================================
Register
====================================
*/

const register = asyncHandler(async (req, res) => {
  const result = await registerUser(req.body);

  res.cookie("accessToken", result.accessToken, {
    ...cookieOptions,
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", result.refreshToken, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  delete result.accessToken;
  delete result.refreshToken;

  return res.status(201).json(
    new ApiResponse(
      201,

      result,

      "User Registered Successfully",
    ),
  );
});

/*
====================================
Login
====================================
*/

const login = asyncHandler(async (req, res) => {
  const result = await loginUser(req.body);

  res.cookie("accessToken", result.accessToken, {
    ...cookieOptions,
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", result.refreshToken, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  delete result.accessToken;
  delete result.refreshToken;

  return res.status(200).json(
    new ApiResponse(
      200,

      result,

      "Login Successful",
    ),
  );
});

/*
====================================
Google Login
====================================
*/

const googleLoginController = asyncHandler(async (req, res) => {
  const result = await googleLogin(req.body.token);

  res.cookie("accessToken", result.accessToken, {
    ...cookieOptions,
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", result.refreshToken, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  delete result.accessToken;
  delete result.refreshToken;

  return res.status(200).json(
    new ApiResponse(
      200,

      result,

      "Google Login Successful",
    ),
  );
});

/*
====================================
Forgot Password
====================================
*/

const forgotPasswordController = asyncHandler(async (req, res) => {
  const result = await forgotPassword(req.body.email);

  return res.status(200).json(
    new ApiResponse(
      200,

      result,

      "Reset Email Sent",
    ),
  );
});

/*
====================================
Reset Password
====================================
*/

const resetPasswordController = asyncHandler(async (req, res) => {
  const result = await resetPassword(req.params.token, req.body.password);

  return res.status(200).json(
    new ApiResponse(
      200,

      result,

      "Password Reset Successful",
    ),
  );
});

/*
====================================
Refresh Token
====================================
*/

const refreshTokenController = asyncHandler(async (req, res) => {
  const result = await refreshAccessToken(req.cookies.refreshToken);

  res.cookie("accessToken", result.accessToken, {
    ...cookieOptions,
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", result.refreshToken, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(200).json(
    new ApiResponse(
      200,

      {},

      "Access Token Refreshed",
    ),
  );
});

/*
====================================
Logout
====================================
*/

const logoutController = asyncHandler(async (req, res) => {
  const result = await logoutUser(req.user._id);

  res.clearCookie("accessToken", cookieOptions);

  res.clearCookie("refreshToken", cookieOptions);

  return res.status(200).json(
    new ApiResponse(
      200,

      result,

      "Logout Successful",
    ),
  );
});

/*
====================================
Current User
====================================
*/

const getCurrentUserController = asyncHandler(async (req, res) => {
  const user = await getCurrentUser(req.user._id);

  return res.status(200).json(
    new ApiResponse(
      200,

      user,

      "Current User Fetched Successfully",
    ),
  );
});

module.exports = {
  register,
  login,
  googleLoginController,
  forgotPasswordController,
  resetPasswordController,
  refreshTokenController,
  logoutController,
  getCurrentUserController,
};

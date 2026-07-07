import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  loginUser,
  registerUser,
  forgotPassword,
  resetPassword,
  logoutUser,
  getCurrentUser,
  googleLogin,
} from "../../services/auth.service";

/*
====================================
Login
====================================
*/

export const loginThunk = createAsyncThunk(
  "auth/login",

  async (data, thunkAPI) => {
    try {
      const response = await loginUser(data);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Login Failed",
      );
    }
  },
);

/*
====================================
Register
====================================
*/

export const registerThunk = createAsyncThunk(
  "auth/register",

  async (data, thunkAPI) => {
    try {
      const response = await registerUser(data);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Registration Failed",
      );
    }
  },
);

/*
====================================
Forgot Password
====================================
*/

export const forgotPasswordThunk = createAsyncThunk(
  "auth/forgotPassword",

  async (data, thunkAPI) => {
    try {
      const response = await forgotPassword(data);

      return response.data.message;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Something went wrong",
      );
    }
  },
);

/*
====================================
Reset Password
====================================
*/

export const resetPasswordThunk = createAsyncThunk(
  "auth/resetPassword",

  async ({ token, data }, thunkAPI) => {
    try {
      const response = await resetPassword(
        token,

        data,
      );

      return response.data.message;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Something went wrong",
      );
    }
  },
);

/*
====================================
Logout
====================================
*/

export const logoutThunk = createAsyncThunk(
  "auth/logout",

  async (_, thunkAPI) => {
    try {
      await logoutUser();

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Logout Failed",
      );
    }
  },
);

/*
====================================
Current User
====================================
*/

export const getCurrentUserThunk = createAsyncThunk(
  "auth/currentUser",

  async (_, thunkAPI) => {
    try {
      const response = await getCurrentUser();

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Unauthorized",
      );
    }
  },
);

/*
====================================
Google login
====================================
*/

export const googleLoginThunk = createAsyncThunk(
  "auth/googleLogin",

  async (token, thunkAPI) => {
    try {
      const response = await googleLogin(token);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Google Login Failed",
      );
    }
  },
);

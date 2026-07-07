import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getUsers,
  searchUsers,
  updateUserRole,
  toggleUserStatus,
  deleteUser,
} from "../../services/user.service";

/*
====================================
Get Users
====================================
*/

export const getUsersThunk = createAsyncThunk(
  "users/getUsers",

  async (_, thunkAPI) => {
    try {
      const response = await getUsers();

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Fetch Users",
      );
    }
  },
);

/*
====================================
Search Users
====================================
*/

export const searchUsersThunk = createAsyncThunk(
  "users/searchUsers",

  async (query, thunkAPI) => {
    try {
      const response = await searchUsers(query);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Search Failed",
      );
    }
  },
);

/*
====================================
Update Role
====================================
*/

export const updateUserRoleThunk = createAsyncThunk(
  "users/updateRole",

  async (
    {
      userId,

      role,
    },

    thunkAPI,
  ) => {
    try {
      const response = await updateUserRole(
        userId,

        role,
      );

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Role Update Failed",
      );
    }
  },
);

/*
====================================
Toggle Status
====================================
*/

export const toggleUserStatusThunk = createAsyncThunk(
  "users/toggleStatus",

  async (
    userId,

    thunkAPI,
  ) => {
    try {
      const response = await toggleUserStatus(userId);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Status Update Failed",
      );
    }
  },
);

/*
====================================
Delete User
====================================
*/

export const deleteUserThunk = createAsyncThunk(
  "users/deleteUser",

  async (
    userId,

    thunkAPI,
  ) => {
    try {
      await deleteUser(userId);

      return userId;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Delete Failed",
      );
    }
  },
);

import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getProfile,
  updateProfile,
  updateProfileImage,
} from "../../services/profile.service";

/*
====================================
Get Profile
====================================
*/

export const getProfileThunk = createAsyncThunk(
  "profile/get",

  async (_, thunkAPI) => {
    try {
      const response = await getProfile();

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Fetch Profile",
      );
    }
  },
);

/*
====================================
Update Profile
====================================
*/

export const updateProfileThunk = createAsyncThunk(
  "profile/update",

  async (data, thunkAPI) => {
    try {
      const response = await updateProfile(data);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Update Profile",
      );
    }
  },
);

/*
====================================
Update Profile Image
====================================
*/

export const updateProfileImageThunk = createAsyncThunk(
  "profile/image",

  async (formData, thunkAPI) => {
    try {
      const response = await updateProfileImage(formData);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Upload Image",
      );
    }
  },
);

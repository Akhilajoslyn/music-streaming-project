import { createAsyncThunk } from "@reduxjs/toolkit";

import { getDashboardStats } from "../../services/dashboard.service";

/*
====================================
Get Dashboard Statistics
====================================
*/

export const getDashboardThunk = createAsyncThunk(
  "dashboard/getDashboard",

  async (_, thunkAPI) => {
    try {
      const response = await getDashboardStats();

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Fetch Dashboard",
      );
    }
  },
);

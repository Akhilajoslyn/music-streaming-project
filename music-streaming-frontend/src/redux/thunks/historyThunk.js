import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  addToHistory,
  getHistory,
  clearHistory,
} from "../../services/history.service";

/*
====================================
Add To History
====================================
*/

export const addToHistoryThunk = createAsyncThunk(
  "history/add",

  async (songId, thunkAPI) => {
    try {
      const response = await addToHistory(songId);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Save History",
      );
    }
  },
);

/*
====================================
Get History
====================================
*/

export const getHistoryThunk = createAsyncThunk(
  "history/get",

  async (params, thunkAPI) => {
    try {
      const response = await getHistory(params);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Fetch History",
      );
    }
  },
);

/*
====================================
Clear History
====================================
*/

export const clearHistoryThunk = createAsyncThunk(
  "history/clear",

  async (_, thunkAPI) => {
    try {
      await clearHistory();

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Clear History",
      );
    }
  },
);

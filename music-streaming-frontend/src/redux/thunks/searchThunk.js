import { createAsyncThunk } from "@reduxjs/toolkit";

import { globalSearch } from "../../services/search.service";

/*
====================================
Global Search
====================================
*/

export const globalSearchThunk = createAsyncThunk(
  "search/globalSearch",

  async (query, thunkAPI) => {
    try {
      const response = await globalSearch(query);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Search Failed",
      );
    }
  },
);

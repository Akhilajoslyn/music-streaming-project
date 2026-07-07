import { createSlice } from "@reduxjs/toolkit";

import {
  addToHistoryThunk,
  getHistoryThunk,
  clearHistoryThunk,
} from "../thunks/historyThunk";

const initialState = {
  history: [],

  pagination: {},

  loading: false,

  error: null,
};

const historySlice = createSlice({
  name: "history",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      /*
        ====================================
        Get History
        ====================================
        */

      .addCase(getHistoryThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(getHistoryThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.history = action.payload.history;

        state.pagination = action.payload.pagination;
      })

      .addCase(getHistoryThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
        ====================================
        Add History
        ====================================
        */

      .addCase(addToHistoryThunk.fulfilled, (state) => {
        // Refresh is handled separately
      })

      /*
        ====================================
        Clear History
        ====================================
        */

      .addCase(clearHistoryThunk.fulfilled, (state) => {
        state.history = [];

        state.pagination = {};
      });
  },
});

export default historySlice.reducer;

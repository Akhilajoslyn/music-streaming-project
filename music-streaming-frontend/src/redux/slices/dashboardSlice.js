import { createSlice } from "@reduxjs/toolkit";

import { getDashboardThunk } from "../thunks/dashboardThunk";

const initialState = {
  stats: null,

  loading: false,

  error: null,
};

const dashboardSlice = createSlice({
  name: "dashboard",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      /*
            ====================================
            Get Dashboard
            ====================================
            */

      .addCase(getDashboardThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(getDashboardThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.stats = action.payload;
      })

      .addCase(getDashboardThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });
  },
});

export default dashboardSlice.reducer;

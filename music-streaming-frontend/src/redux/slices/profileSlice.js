import { createSlice } from "@reduxjs/toolkit";

import {
  getProfileThunk,
  updateProfileThunk,
  updateProfileImageThunk,
} from "../thunks/profileThunk";

const initialState = {
  loading: false,

  error: null,
};

const profileSlice = createSlice({
  name: "profile",

  initialState,

  reducers: {
    clearProfileError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    /*
        ====================================
        Get Profile
        ====================================
        */

    builder

      .addCase(
        getProfileThunk.pending,

        (state) => {
          state.loading = true;

          state.error = null;
        },
      )

      .addCase(
        getProfileThunk.fulfilled,

        (state) => {
          state.loading = false;
        },
      )

      .addCase(
        getProfileThunk.rejected,

        (state, action) => {
          state.loading = false;

          state.error = action.payload;
        },
      );

    /*
        ====================================
        Update Profile
        ====================================
        */

    builder

      .addCase(
        updateProfileThunk.pending,

        (state) => {
          state.loading = true;

          state.error = null;
        },
      )

      .addCase(
        updateProfileThunk.fulfilled,

        (state) => {
          state.loading = false;
        },
      )

      .addCase(
        updateProfileThunk.rejected,

        (state, action) => {
          state.loading = false;

          state.error = action.payload;
        },
      );

    /*
        ====================================
        Update Profile Image
        ====================================
        */

    builder

      .addCase(
        updateProfileImageThunk.pending,

        (state) => {
          state.loading = true;

          state.error = null;
        },
      )

      .addCase(
        updateProfileImageThunk.fulfilled,

        (state) => {
          state.loading = false;
        },
      )

      .addCase(
        updateProfileImageThunk.rejected,

        (state, action) => {
          state.loading = false;

          state.error = action.payload;
        },
      );
  },
});

export const { clearProfileError } = profileSlice.actions;

export default profileSlice.reducer;

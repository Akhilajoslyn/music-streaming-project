import { createSlice } from "@reduxjs/toolkit";

import {
  loginThunk,
  registerThunk,
  googleLoginThunk,
  forgotPasswordThunk,
  resetPasswordThunk,
  logoutThunk,
  getCurrentUserThunk,
} from "../thunks/authThunk";

const initialState = {
  user: null,

  isAuthenticated: false,

  loading: false,

  authLoading: true,

  error: null,

  successMessage: null,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    clearError: (state) => {
      state.error = null;
    },

    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },

    /*
        ====================================
        Update User
        ====================================
        */

    updateUser: (state, action) => {
      state.user = {
        ...state.user,

        ...action.payload,
      };
    },
  },

  extraReducers: (builder) => {
    /*
        ====================================
        Login
        ====================================
        */

    builder

      .addCase(loginThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.user = action.payload.user;

        state.isAuthenticated = true;
      })

      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });

    /*
        ====================================
        Register
        ====================================
        */

    builder

      .addCase(registerThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(registerThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.user = action.payload.user;

        state.isAuthenticated = true;
      })

      .addCase(registerThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });

    /*
        ====================================
        Google Login
        ====================================
        */

    builder

      .addCase(googleLoginThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(googleLoginThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.user = action.payload.user;

        state.isAuthenticated = true;
      })

      .addCase(googleLoginThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });

    /*
        ====================================
        Forgot Password
        ====================================
        */

    builder

      .addCase(forgotPasswordThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(forgotPasswordThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.successMessage = action.payload;
      })

      .addCase(forgotPasswordThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });

    /*
        ====================================
        Reset Password
        ====================================
        */

    builder

      .addCase(resetPasswordThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(resetPasswordThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.successMessage = action.payload;
      })

      .addCase(resetPasswordThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });

    /*
        ====================================
        Logout
        ====================================
        */

    builder.addCase(logoutThunk.fulfilled, (state) => {
      state.user = null;

      state.isAuthenticated = false;
    });

    /*
        ====================================
        Current User
        ====================================
        */

    builder

      .addCase(getCurrentUserThunk.pending, (state) => {
        state.authLoading = true;
      })

      .addCase(getCurrentUserThunk.fulfilled, (state, action) => {
        state.authLoading = false;

        state.user = action.payload;

        state.isAuthenticated = true;
      })

      .addCase(getCurrentUserThunk.rejected, (state) => {
        state.authLoading = false;

        state.user = null;

        state.isAuthenticated = false;
      });
  },
});

export const {
  clearError,

  clearSuccessMessage,

  updateUser,
} = authSlice.actions;

export default authSlice.reducer;

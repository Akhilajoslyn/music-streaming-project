import { createSlice } from "@reduxjs/toolkit";

import {
  getUsersThunk,
  searchUsersThunk,
  updateUserRoleThunk,
  toggleUserStatusThunk,
  deleteUserThunk,
} from "../thunks/userThunk";

const initialState = {
  users: [],

  loading: false,

  error: null,
};

const userSlice = createSlice({
  name: "users",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    /*
        ====================================
        Get Users
        ====================================
        */

    builder

      .addCase(getUsersThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(getUsersThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.users = action.payload.users;
      })

      .addCase(getUsersThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });

    /*
        ====================================
        Search Users
        ====================================
        */

    builder

      .addCase(searchUsersThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(searchUsersThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.users = action.payload.users;
      })

      .addCase(searchUsersThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });

    /*
        ====================================
        Update User Role
        ====================================
        */

    builder.addCase(updateUserRoleThunk.fulfilled, (state, action) => {
      state.users = state.users.map((user) =>
        user._id === action.payload._id ? action.payload : user,
      );
    });

    /*
        ====================================
        Toggle User Status
        ====================================
        */

    builder.addCase(toggleUserStatusThunk.fulfilled, (state, action) => {
      state.users = state.users.map((user) =>
        user._id === action.payload._id ? action.payload : user,
      );
    });

    /*
        ====================================
        Delete User
        ====================================
        */

    builder.addCase(deleteUserThunk.fulfilled, (state, action) => {
      state.users = state.users.filter((user) => user._id !== action.payload);
    });
  },
});

export default userSlice.reducer;

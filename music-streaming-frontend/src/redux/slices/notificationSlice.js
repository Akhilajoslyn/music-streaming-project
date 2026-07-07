import { createSlice } from "@reduxjs/toolkit";

import {
  getNotificationsThunk,
  markAsReadThunk,
  markAllAsReadThunk,
  deleteNotificationThunk,
  deleteAllNotificationsThunk,
} from "../thunks/notificationThunk";

const initialState = {
  notifications: [],

  unreadCount: 0,

  loading: false,

  error: null,
};

const notificationSlice = createSlice({
  name: "notifications",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      /*
            ====================================
            Get Notifications
            ====================================
            */

      .addCase(getNotificationsThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(getNotificationsThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.notifications = action.payload;

        state.unreadCount = action.payload.filter(
          (notification) => !notification.isRead,
        ).length;
      })

      .addCase(getNotificationsThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Mark One As Read
            ====================================
            */

      .addCase(markAsReadThunk.fulfilled, (state, action) => {
        state.notifications = state.notifications.map((notification) =>
          notification._id === action.payload._id
            ? action.payload
            : notification,
        );

        state.unreadCount = state.notifications.filter(
          (notification) => !notification.isRead,
        ).length;
      })

      /*
            ====================================
            Mark All As Read
            ====================================
            */

      .addCase(markAllAsReadThunk.fulfilled, (state) => {
        state.notifications = state.notifications.map((notification) => ({
          ...notification,

          isRead: true,
        }));

        state.unreadCount = 0;
      })

      /*
            ====================================
            Delete Notification
            ====================================
            */

      .addCase(deleteNotificationThunk.fulfilled, (state, action) => {
        state.notifications = state.notifications.filter(
          (notification) => notification._id !== action.payload,
        );

        state.unreadCount = state.notifications.filter(
          (notification) => !notification.isRead,
        ).length;
      })

      /*
            ====================================
            Delete All Notifications
            ====================================
            */

      .addCase(deleteAllNotificationsThunk.fulfilled, (state) => {
        state.notifications = [];

        state.unreadCount = 0;
      });
  },
});

export default notificationSlice.reducer;

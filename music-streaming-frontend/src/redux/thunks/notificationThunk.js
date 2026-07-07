import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  deleteAllNotifications,
} from "../../services/notification.service";

/*
====================================
Get Notifications
====================================
*/

export const getNotificationsThunk = createAsyncThunk(
  "notifications/get",

  async (_, thunkAPI) => {
    try {
      const response = await getNotifications();

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Fetch Notifications",
      );
    }
  },
);

/*
====================================
Mark As Read
====================================
*/

export const markAsReadThunk = createAsyncThunk(
  "notifications/read",

  async (
    id,

    thunkAPI,
  ) => {
    try {
      const response = await markAsRead(id);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Mark As Read",
      );
    }
  },
);

/*
====================================
Mark All As Read
====================================
*/

export const markAllAsReadThunk = createAsyncThunk(
  "notifications/readAll",

  async (_, thunkAPI) => {
    try {
      await markAllAsRead();

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Mark All As Read",
      );
    }
  },
);

/*
====================================
Delete Notification
====================================
*/

export const deleteNotificationThunk = createAsyncThunk(
  "notifications/delete",

  async (
    notificationId,

    thunkAPI,
  ) => {
    try {
      await deleteNotification(notificationId);

      return notificationId;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Delete Notification",
      );
    }
  },
);

/*
====================================
Delete All Notifications
====================================
*/

export const deleteAllNotificationsThunk = createAsyncThunk(
  "notifications/deleteAll",

  async (_, thunkAPI) => {
    try {
      await deleteAllNotifications();

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Delete All Notifications",
      );
    }
  },
);

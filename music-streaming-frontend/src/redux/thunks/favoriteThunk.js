import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getFavorites,
  addFavorite,
  removeFavorite,
  checkFavorite,
} from "../../services/favorite.service";

/*
====================================
Get Favorites
====================================
*/

export const getFavoritesThunk = createAsyncThunk(
  "favorites/get",

  async (_, thunkAPI) => {
    try {
      const response = await getFavorites();

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Fetch Favorites",
      );
    }
  },
);

/*
====================================
Add Favorite
====================================
*/

export const addFavoriteThunk = createAsyncThunk(
  "favorites/add",

  async (songId, thunkAPI) => {
    try {
      const response = await addFavorite(songId);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Add Favorite",
      );
    }
  },
);

/*
====================================
Remove Favorite
====================================
*/

export const removeFavoriteThunk = createAsyncThunk(
  "favorites/remove",

  async (songId, thunkAPI) => {
    try {
      await removeFavorite(songId);

      return songId;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Remove Favorite",
      );
    }
  },
);

/*
====================================
Check Favorite
====================================
*/

export const checkFavoriteThunk = createAsyncThunk(
  "favorites/check",

  async (songId, thunkAPI) => {
    try {
      const response = await checkFavorite(songId);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Check Favorite",
      );
    }
  },
);

import { createSlice } from "@reduxjs/toolkit";

import {
  getFavoritesThunk,
  addFavoriteThunk,
  removeFavoriteThunk,
  checkFavoriteThunk,
} from "../thunks/favoriteThunk";

const initialState = {
  favorites: [],

  favoriteStatus: {},

  loading: false,

  error: null,
};

const favoriteSlice = createSlice({
  name: "favorites",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(getFavoritesThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(getFavoritesThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.favorites = action.payload.filter((favorite) => favorite.song);
      })

      .addCase(getFavoritesThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      .addCase(addFavoriteThunk.fulfilled, (state, action) => {
        state.favorites.push(action.payload);
      })

      .addCase(removeFavoriteThunk.fulfilled, (state, action) => {
        state.favorites = state.favorites.filter(
          (favorite) => favorite.song && favorite.song._id !== action.payload,
        );
      })

      .addCase(checkFavoriteThunk.fulfilled, (state, action) => {
        state.favoriteStatus = action.payload;
      });
  },
});

export default favoriteSlice.reducer;

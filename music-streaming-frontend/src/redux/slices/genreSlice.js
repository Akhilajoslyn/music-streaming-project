import { createSlice } from "@reduxjs/toolkit";

import {
  getGenresThunk,
  createGenreThunk,
  updateGenreThunk,
  deleteGenreThunk,
  searchGenresThunk,
} from "../thunks/genreThunk";

const initialState = {
  genres: [],

  loading: false,

  error: null,
};

const genreSlice = createSlice({
  name: "genres",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      /*
            ====================================
            Get Genres
            ====================================
            */

      .addCase(getGenresThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(getGenresThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.genres = action.payload.genres;
      })

      .addCase(getGenresThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Create Genre
            ====================================
            */

      .addCase(createGenreThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(createGenreThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.genres.unshift(action.payload);
      })

      .addCase(createGenreThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Update Genre
            ====================================
            */

      .addCase(updateGenreThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(updateGenreThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.genres = state.genres.map((genre) =>
          genre._id === action.payload._id ? action.payload : genre,
        );
      })

      .addCase(updateGenreThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Delete Genre
            ====================================
            */

      .addCase(deleteGenreThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(deleteGenreThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.genres = state.genres.filter(
          (genre) => genre._id !== action.payload,
        );
      })

      .addCase(deleteGenreThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Search Genres
            ====================================
            */

      .addCase(searchGenresThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(searchGenresThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.genres = action.payload;
      })

      .addCase(searchGenresThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });
  },
});

export default genreSlice.reducer;

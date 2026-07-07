import { createSlice } from "@reduxjs/toolkit";

import {
  getAlbumsThunk,
  getAlbumByIdThunk,
  createAlbumThunk,
  updateAlbumThunk,
  deleteAlbumThunk,
  searchAlbumsThunk,
} from "../thunks/albumThunk";

const initialState = {
  albums: [],

  album: null,

  songs: [],

  totalSongs: 0,

  loading: false,

  error: null,
};

const albumSlice = createSlice({
  name: "albums",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      /*
            ====================================
            Get Albums
            ====================================
            */

      .addCase(getAlbumsThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(getAlbumsThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.albums = action.payload.albums;
      })

      .addCase(getAlbumsThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Get Album Details
            ====================================
            */

      .addCase(getAlbumByIdThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(getAlbumByIdThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.album = action.payload.album;

        state.songs = action.payload.songs;

        state.totalSongs = action.payload.totalSongs;
      })

      .addCase(getAlbumByIdThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Create Album
            ====================================
            */

      .addCase(createAlbumThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(createAlbumThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.albums.unshift(action.payload);
      })

      .addCase(createAlbumThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Update Album
            ====================================
            */

      .addCase(updateAlbumThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(updateAlbumThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.albums = state.albums.map((album) =>
          album._id === action.payload._id ? action.payload : album,
        );

        if (state.album && state.album._id === action.payload._id) {
          state.album = action.payload;
        }
      })

      .addCase(updateAlbumThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Delete Album
            ====================================
            */

      .addCase(deleteAlbumThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(deleteAlbumThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.albums = state.albums.filter(
          (album) => album._id !== action.payload,
        );
      })

      .addCase(deleteAlbumThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Search Albums
            ====================================
            */

      .addCase(searchAlbumsThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(searchAlbumsThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.albums = action.payload;
      })

      .addCase(searchAlbumsThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });
  },
});

export default albumSlice.reducer;

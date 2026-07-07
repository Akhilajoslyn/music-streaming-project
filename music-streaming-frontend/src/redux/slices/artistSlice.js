import { createSlice } from "@reduxjs/toolkit";

import {
  getArtistsThunk,
  getArtistByIdThunk,
  createArtistThunk,
  updateArtistThunk,
  deleteArtistThunk,
  searchArtistsThunk,
} from "../thunks/artistThunk";

const initialState = {
  artists: [],

  artist: null,

  songs: [],

  albums: [],

  totalSongs: 0,

  totalAlbums: 0,

  loading: false,

  error: null,
};

const artistSlice = createSlice({
  name: "artists",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      /*
            ====================================
            Get Artists
            ====================================
            */

      .addCase(getArtistsThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(getArtistsThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.artists = action.payload.artists;
      })

      .addCase(getArtistsThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Get Artist Details
            ====================================
            */

      .addCase(getArtistByIdThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(getArtistByIdThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.artist = action.payload.artist;

        state.songs = action.payload.songs;

        state.albums = action.payload.albums;

        state.totalSongs = action.payload.totalSongs;

        state.totalAlbums = action.payload.totalAlbums;
      })

      .addCase(getArtistByIdThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Create Artist
            ====================================
            */

      .addCase(createArtistThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(createArtistThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.artists.unshift(action.payload);
      })

      .addCase(createArtistThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Update Artist
            ====================================
            */

      .addCase(updateArtistThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(updateArtistThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.artists = state.artists.map((artist) =>
          artist._id === action.payload._id ? action.payload : artist,
        );

        if (state.artist && state.artist._id === action.payload._id) {
          state.artist = action.payload;
        }
      })

      .addCase(updateArtistThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Delete Artist
            ====================================
            */

      .addCase(deleteArtistThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(deleteArtistThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.artists = state.artists.filter(
          (artist) => artist._id !== action.payload,
        );
      })

      .addCase(deleteArtistThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Search Artist
            ====================================
            */

      .addCase(searchArtistsThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(searchArtistsThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.artists = action.payload;
      })

      .addCase(searchArtistsThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });
  },
});

export default artistSlice.reducer;

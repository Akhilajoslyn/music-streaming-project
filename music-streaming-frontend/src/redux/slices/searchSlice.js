import { createSlice } from "@reduxjs/toolkit";

import { globalSearchThunk } from "../thunks/searchThunk";

const initialState = {
  songs: [],

  artists: [],

  albums: [],

  genres: [],

  artistSongs: [],

  albumSongs: [],

  genreSongs: [],

  totalResults: 0,

  loading: false,

  error: null,
};

const searchSlice = createSlice({
  name: "search",

  initialState,

  reducers: {
    clearSearch: (state) => {
      state.songs = [];

      state.artists = [];

      state.albums = [];

      state.genres = [];

      state.artistSongs = [];

      state.albumSongs = [];

      state.genreSongs = [];

      state.totalResults = 0;

      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(globalSearchThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(globalSearchThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.songs = action.payload.songs;

        state.artists = action.payload.artists;

        state.albums = action.payload.albums;

        state.genres = action.payload.genres;

        state.artistSongs = action.payload.artistSongs;

        state.albumSongs = action.payload.albumSongs;

        state.genreSongs = action.payload.genreSongs;

        state.totalResults = action.payload.totalResults;
      })

      .addCase(globalSearchThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });
  },
});

export const { clearSearch } = searchSlice.actions;

export default searchSlice.reducer;

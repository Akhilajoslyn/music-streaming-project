import { createSlice } from "@reduxjs/toolkit";

import {
  getPlaylistsThunk,
  createPlaylistThunk,
  getPlaylistThunk,
  updatePlaylistThunk,
  deletePlaylistThunk,
  addSongThunk,
  removeSongThunk,
  getPlaylistSongsThunk,
} from "../thunks/playlistThunk";

const initialState = {
  playlists: [],

  currentPlaylist: null,

  playlistSongs: [],

  pagination: {},

  loading: false,

  error: null,
};

const playlistSlice = createSlice({
  name: "playlists",

  initialState,

  reducers: {
    clearCurrentPlaylist: (state) => {
      state.currentPlaylist = null;

      state.playlistSongs = [];
    },
  },

  extraReducers: (builder) => {
    builder

      /*
            ====================================
            Get Playlists
            ====================================
            */

      .addCase(getPlaylistsThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(getPlaylistsThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.playlists = action.payload.playlists;

        state.pagination = action.payload.pagination;
      })

      .addCase(getPlaylistsThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Create Playlist
            ====================================
            */

      .addCase(createPlaylistThunk.fulfilled, (state, action) => {
        state.playlists.unshift(action.payload);
      })

      /*
            ====================================
            Get Playlist
            ====================================
            */

      .addCase(getPlaylistThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(getPlaylistThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.currentPlaylist = action.payload;
      })

      .addCase(getPlaylistThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      /*
            ====================================
            Update Playlist
            ====================================
            */

      .addCase(updatePlaylistThunk.fulfilled, (state, action) => {
        state.currentPlaylist = action.payload;

        state.playlists = state.playlists.map((playlist) =>
          playlist._id === action.payload._id ? action.payload : playlist,
        );
      })

      /*
            ====================================
            Delete Playlist
            ====================================
            */

      .addCase(deletePlaylistThunk.fulfilled, (state, action) => {
        state.playlists = state.playlists.filter(
          (playlist) => playlist._id !== action.payload,
        );
      })

      /*
            ====================================
            Add Song
            ====================================
            */

      .addCase(
        addSongThunk.fulfilled,

        (state, action) => {
          state.currentPlaylist = action.payload;

          state.playlistSongs = action.payload.songs;
        },
      )

      /*
            ====================================
            Remove Song
            ====================================
            */

      .addCase(removeSongThunk.fulfilled, (state, action) => {
        state.currentPlaylist = action.payload;

        state.playlistSongs = action.payload.songs;
      })

      /*
            ====================================
            Playlist Songs
            ====================================
            */

      .addCase(getPlaylistSongsThunk.fulfilled, (state, action) => {
        state.playlistSongs = action.payload;
      });
  },
});

export const { clearCurrentPlaylist } = playlistSlice.actions;

export default playlistSlice.reducer;

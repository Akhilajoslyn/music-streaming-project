import { createSlice } from "@reduxjs/toolkit";

import {
  getSongsThunk,
  getSongThunk,
  playSongThunk,
  createSongThunk,
  updateSongThunk,
  deleteSongThunk,
  searchSongsThunk,
} from "../thunks/songThunk";

const initialState = {
  songs: [],

  currentSong: null,

  loading: false,

  error: null,

  pagination: {
    currentPage: 1,

    totalPages: 1,

    totalSongs: 0,

    limit: 10,
  },
};
const songSlice = createSlice({
  name: "songs",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    /*
        ====================================
        Get Songs
        ====================================
        */

    builder

      .addCase(getSongsThunk.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(getSongsThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.songs = action.payload.songs;

        state.pagination = action.payload.pagination;
      })

      .addCase(getSongsThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });

    /*
        ====================================
        Get Song
        ====================================
        */

    builder

      .addCase(getSongThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(getSongThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.currentSong = action.payload;
      })

      .addCase(getSongThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });

    /*
        ====================================
        Play Song
        ====================================
        */

    builder.addCase(playSongThunk.fulfilled, (state, action) => {
      state.currentSong = action.payload;
    });

    /*
        ====================================
        Create Song
        ====================================
        */

    builder

      .addCase(createSongThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(createSongThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.songs.unshift(action.payload);
      })

      .addCase(createSongThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });

    /*
        ====================================
        Update Song
        ====================================
        */

    builder

      .addCase(updateSongThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(updateSongThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.songs = state.songs.map((song) =>
          song._id === action.payload._id ? action.payload : song,
        );
      })

      .addCase(updateSongThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });

    /*
        ====================================
        Delete Song
        ====================================
        */

    builder

      .addCase(deleteSongThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(deleteSongThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.songs = state.songs.filter(
          (song) => song._id !== action.meta.arg,
        );
      })

      .addCase(deleteSongThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      .addCase(searchSongsThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(searchSongsThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.songs = action.payload;
      })

      .addCase(searchSongsThunk.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      });
  },
});

export default songSlice.reducer;

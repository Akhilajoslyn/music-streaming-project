import { createSlice } from "@reduxjs/toolkit";

/*
====================================
Initial State
====================================
*/

const initialState = {
  currentSong: null,

  isPlaying: false,

  currentTime: 0,

  duration: 0,

  currentSongDuration: 0,

  volume: 1,

  queue: [],

  shuffle: false,

  repeatMode: "off",
};

const playerSlice = createSlice({
  name: "player",

  initialState,

  reducers: {
    /*
        ====================================
        Play Song
        ====================================
        */

    playSong: (state, action) => {
      state.currentSong = action.payload;

      state.isPlaying = true;
    },

    /*
        ====================================
        Play / Pause
        ====================================
        */

    togglePlayPause: (state) => {
      state.isPlaying = !state.isPlaying;
    },

    /*
        ====================================
        Current Time
        ====================================
        */

    setCurrentTime: (state, action) => {
      state.currentTime = action.payload;
    },

    /*
        ====================================
        Duration
        ====================================
        */

    setDuration: (state, action) => {
      state.duration = action.payload;

      state.currentSongDuration = Math.floor(action.payload);
    },

    /*
        ====================================
        Volume
        ====================================
        */

    setVolume: (state, action) => {
      state.volume = action.payload;
    },

    /*
        ====================================
        Queue
        ====================================
        */

    setQueue: (state, action) => {
      state.queue = action.payload;
    },

    /*
        ====================================
        Next Song
        ====================================
        */

    nextSong: (state) => {
      if (!state.currentSong || state.queue.length === 0) {
        return;
      }

      // Shuffle

      if (state.shuffle) {
        let randomIndex;

        do {
          randomIndex = Math.floor(Math.random() * state.queue.length);
        } while (
          state.queue[randomIndex]._id === state.currentSong._id &&
          state.queue.length > 1
        );

        state.currentSong = state.queue[randomIndex];

        state.isPlaying = true;

        return;
      }

      const currentIndex = state.queue.findIndex(
        (song) => song._id === state.currentSong._id,
      );

      // Normal Next

      if (currentIndex < state.queue.length - 1) {
        state.currentSong = state.queue[currentIndex + 1];

        state.isPlaying = true;

        return;
      }

      // Repeat All

      if (state.repeatMode === "all") {
        state.currentSong = state.queue[0];

        state.isPlaying = true;

        return;
      }

      // Stop

      state.isPlaying = false;
    },

    /*
        ====================================
        Previous Song
        ====================================
        */

    previousSong: (state) => {
      if (!state.currentSong || state.queue.length === 0) {
        return;
      }

      const currentIndex = state.queue.findIndex(
        (song) => song._id === state.currentSong._id,
      );

      if (currentIndex > 0) {
        state.currentSong = state.queue[currentIndex - 1];

        state.isPlaying = true;

        return;
      }

      if (state.repeatMode === "all") {
        state.currentSong = state.queue[state.queue.length - 1];

        state.isPlaying = true;
      }
    },

    /*
        ====================================
        Shuffle
        ====================================
        */

    toggleShuffle: (state) => {
      state.shuffle = !state.shuffle;
    },

    /*
        ====================================
        Repeat
        ====================================
        */

    toggleRepeat: (state) => {
      if (state.repeatMode === "off") {
        state.repeatMode = "all";
      } else if (state.repeatMode === "all") {
        state.repeatMode = "one";
      } else {
        state.repeatMode = "off";
      }
    },
  },
});

export const {
  playSong,

  togglePlayPause,

  setCurrentTime,

  setDuration,

  setVolume,

  setQueue,

  nextSong,

  previousSong,

  toggleShuffle,

  toggleRepeat,
} = playerSlice.actions;

export default playerSlice.reducer;

import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getSongs,
  getSongById,
  playSong,
  createSong,
  updateSong,
  deleteSong,
  searchSongs,
} from "../../services/song.service";

/*
====================================
Get Songs
====================================
*/

export const getSongsThunk = createAsyncThunk(
  "songs/getSongs",

  async (params, thunkAPI) => {
    try {
      const response = await getSongs(params);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Fetch Songs",
      );
    }
  },
);

/*
====================================
Get Song By Id
====================================
*/

export const getSongThunk = createAsyncThunk(
  "songs/getSong",

  async (songId, thunkAPI) => {
    try {
      const response = await getSongById(songId);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Fetch Song",
      );
    }
  },
);

/*
====================================
Play Song
====================================
*/

export const playSongThunk = createAsyncThunk(
  "songs/playSong",

  async (songId, thunkAPI) => {
    try {
      const response = await playSong(songId);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Unable to Play Song",
      );
    }
  },
);

/*
====================================
Create Song
====================================
*/

export const createSongThunk = createAsyncThunk(
  "songs/createSong",

  async (formData, thunkAPI) => {
    try {
      const response = await createSong(formData);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Create Song",
      );
    }
  },
);

/*
====================================
Update Song
====================================
*/

export const updateSongThunk = createAsyncThunk(
  "songs/updateSong",

  async ({ songId, data }, thunkAPI) => {
    try {
      const response = await updateSong(songId, data);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Update Song",
      );
    }
  },
);

/*
====================================
Delete Song
====================================
*/

export const deleteSongThunk = createAsyncThunk(
  "songs/deleteSong",

  async (songId, thunkAPI) => {
    try {
      await deleteSong(songId);

      return songId;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Delete Song",
      );
    }
  },
);

/*
====================================
Search Songs
====================================
*/

export const searchSongsThunk = createAsyncThunk(
  "songs/searchSongs",

  async (query, thunkAPI) => {
    try {
      const response = await searchSongs(query);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Search Failed",
      );
    }
  },
);

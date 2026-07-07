import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  createPlaylist,
  getPlaylists,
  getPlaylistById,
  updatePlaylist,
  deletePlaylist,
  addSongToPlaylist,
  removeSongFromPlaylist,
  getPlaylistSongs,
} from "../../services/playlist.service";

/*
====================================
Get Playlists
====================================
*/

export const getPlaylistsThunk = createAsyncThunk(
  "playlists/getPlaylists",

  async (params, thunkAPI) => {
    try {
      const response = await getPlaylists(params);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Fetch Playlists",
      );
    }
  },
);

/*
====================================
Create Playlist
====================================
*/

export const createPlaylistThunk = createAsyncThunk(
  "playlists/create",

  async (data, thunkAPI) => {
    try {
      const response = await createPlaylist(data);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Create Playlist",
      );
    }
  },
);

/*
====================================
Get Playlist
====================================
*/

export const getPlaylistThunk = createAsyncThunk(
  "playlists/get",

  async (playlistId, thunkAPI) => {
    try {
      const response = await getPlaylistById(playlistId);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Fetch Playlist",
      );
    }
  },
);

/*
====================================
Update Playlist
====================================
*/

export const updatePlaylistThunk = createAsyncThunk(
  "playlists/update",

  async ({ playlistId, data }, thunkAPI) => {
    try {
      const response = await updatePlaylist(
        playlistId,

        data,
      );

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Update Playlist",
      );
    }
  },
);

/*
====================================
Delete Playlist
====================================
*/

export const deletePlaylistThunk = createAsyncThunk(
  "playlists/delete",

  async (playlistId, thunkAPI) => {
    try {
      await deletePlaylist(playlistId);

      return playlistId;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Delete Playlist",
      );
    }
  },
);

/*
====================================
Add Song
====================================
*/

export const addSongThunk = createAsyncThunk(
  "playlists/addSong",

  async ({ playlistId, songId }, thunkAPI) => {
    try {
      const response = await addSongToPlaylist(
        playlistId,

        songId,
      );

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Add Song",
      );
    }
  },
);

/*
====================================
Remove Song
====================================
*/

export const removeSongThunk = createAsyncThunk(
  "playlists/removeSong",

  async ({ playlistId, songId }, thunkAPI) => {
    try {
      const response = await removeSongFromPlaylist(
        playlistId,

        songId,
      );

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Remove Song",
      );
    }
  },
);

/*
====================================
Playlist Songs
====================================
*/

export const getPlaylistSongsThunk = createAsyncThunk(
  "playlists/getSongs",

  async (playlistId, thunkAPI) => {
    try {
      const response = await getPlaylistSongs(playlistId);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Fetch Songs",
      );
    }
  },
);

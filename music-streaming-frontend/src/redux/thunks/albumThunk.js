import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getAlbums,
  getAlbumById,
  createAlbum,
  updateAlbum,
  deleteAlbum,
  searchAlbums,
} from "../../services/album.service";

/*
====================================
Get Albums
====================================
*/

export const getAlbumsThunk = createAsyncThunk(
  "albums/getAlbums",

  async (_, thunkAPI) => {
    try {
      const response = await getAlbums();

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Fetch Albums",
      );
    }
  },
);

/*
====================================
Get Album Details
====================================
*/

export const getAlbumByIdThunk = createAsyncThunk(
  "albums/getAlbumById",

  async (albumId, thunkAPI) => {
    try {
      const response = await getAlbumById(albumId);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Fetch Album",
      );
    }
  },
);

/*
====================================
Create Album
====================================
*/

export const createAlbumThunk = createAsyncThunk(
  "albums/createAlbum",

  async (formData, thunkAPI) => {
    try {
      const response = await createAlbum(formData);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Create Album",
      );
    }
  },
);

/*
====================================
Update Album
====================================
*/

export const updateAlbumThunk = createAsyncThunk(
  "albums/updateAlbum",

  async (
    {
      albumId,

      formData,
    },

    thunkAPI,
  ) => {
    try {
      const response = await updateAlbum(
        albumId,

        formData,
      );

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Update Album",
      );
    }
  },
);

/*
====================================
Delete Album
====================================
*/

export const deleteAlbumThunk = createAsyncThunk(
  "albums/deleteAlbum",

  async (albumId, thunkAPI) => {
    try {
      await deleteAlbum(albumId);

      return albumId;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Delete Album",
      );
    }
  },
);

/*
====================================
Search Albums
====================================
*/

export const searchAlbumsThunk = createAsyncThunk(
  "albums/searchAlbums",

  async (query, thunkAPI) => {
    try {
      const response = await searchAlbums(query);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Search Failed",
      );
    }
  },
);

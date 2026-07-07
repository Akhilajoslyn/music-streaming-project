import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getArtists,
  createArtist,
  updateArtist,
  deleteArtist,
  searchArtists,
  getArtistById,
} from "../../services/artist.service";

/*
====================================
Get Artists
====================================
*/

export const getArtistsThunk = createAsyncThunk(
  "artists/getArtists",

  async (_, thunkAPI) => {
    try {
      const response = await getArtists();

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Fetch Artists",
      );
    }
  },
);

/*
====================================
Create Artist
====================================
*/

export const createArtistThunk = createAsyncThunk(
  "artists/createArtist",

  async (formData, thunkAPI) => {
    try {
      const response = await createArtist(formData);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Create Artist",
      );
    }
  },
);

/*
====================================
Update Artist
====================================
*/

export const updateArtistThunk = createAsyncThunk(
  "artists/updateArtist",

  async ({ artistId, formData }, thunkAPI) => {
    try {
      const response = await updateArtist(
        artistId,

        formData,
      );

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Update Artist",
      );
    }
  },
);

/*
====================================
Delete Artist
====================================
*/

export const deleteArtistThunk = createAsyncThunk(
  "artists/deleteArtist",

  async (artistId, thunkAPI) => {
    try {
      await deleteArtist(artistId);

      return artistId;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Delete Artist",
      );
    }
  },
);

/*
====================================
Search Artists
====================================
*/

export const searchArtistsThunk = createAsyncThunk(
  "artists/searchArtists",

  async (query, thunkAPI) => {
    try {
      const response = await searchArtists(query);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Search Failed",
      );
    }
  },
);

/*
====================================
Get Artist Details
====================================
*/

export const getArtistByIdThunk = createAsyncThunk(
  "artist/details",

  async (
    artistId,

    thunkAPI,
  ) => {
    try {
      const response = await getArtistById(artistId);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed To Fetch Artist",
      );
    }
  },
);

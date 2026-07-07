import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getGenres,
  createGenre,
  updateGenre,
  deleteGenre,
  searchGenres,
} from "../../services/genre.service";

/*
====================================
Get Genres
====================================
*/

export const getGenresThunk = createAsyncThunk(
  "genres/getGenres",

  async (_, thunkAPI) => {
    try {
      const response = await getGenres();

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Fetch Genres",
      );
    }
  },
);

/*
====================================
Create Genre
====================================
*/

export const createGenreThunk = createAsyncThunk(
  "genres/createGenre",

  async (data, thunkAPI) => {
    try {
      const response = await createGenre(data);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Create Genre",
      );
    }
  },
);

/*
====================================
Update Genre
====================================
*/

export const updateGenreThunk = createAsyncThunk(
  "genres/updateGenre",

  async (
    {
      genreId,

      data,
    },

    thunkAPI,
  ) => {
    try {
      const response = await updateGenre(
        genreId,

        data,
      );

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Update Genre",
      );
    }
  },
);

/*
====================================
Delete Genre
====================================
*/

export const deleteGenreThunk = createAsyncThunk(
  "genres/deleteGenre",

  async (genreId, thunkAPI) => {
    try {
      await deleteGenre(genreId);

      return genreId;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Delete Genre",
      );
    }
  },
);

/*
====================================
Search Genres
====================================
*/

export const searchGenresThunk = createAsyncThunk(
  "genres/searchGenres",

  async (query, thunkAPI) => {
    try {
      const response = await searchGenres(query);

      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Search Failed",
      );
    }
  },
);

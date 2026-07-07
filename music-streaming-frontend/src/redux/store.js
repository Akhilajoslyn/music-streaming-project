import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import songReducer from "./slices/songSlice";
import playlistReducer from "./slices/playlistSlice";
import artistReducer from "./slices/artistSlice";
import albumReducer from "./slices/albumSlice";
import genreReducer from "./slices/genreSlice";
import favoriteReducer from "./slices/favoriteSlice";
import historyReducer from "./slices/historySlice";
import playerReducer from "./slices/playerSlice";
import dashboardReducer from "./slices/dashboardSlice";
import userReducer from "./slices/userSlice";
import searchReducer from "./slices/searchSlice";
import profileReducer from "./slices/profileSlice";
import notificationReducer from "./slices/notificationSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,

    songs: songReducer,

    playlists: playlistReducer,

    artists: artistReducer,

    albums: albumReducer,

    genres: genreReducer,

    favorites: favoriteReducer,

    history: historyReducer,

    player: playerReducer,

    dashboard: dashboardReducer,

    users: userReducer,

    search: searchReducer,

    profile: profileReducer,

    notifications: notificationReducer,
  },
});

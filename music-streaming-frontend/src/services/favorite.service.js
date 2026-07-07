import api from "./api";

/*
====================================
Get Favorites
====================================
*/

export const getFavorites = () => {
  return api.get("/favorites");
};

/*
====================================
Add Favorite
====================================
*/

export const addFavorite = (songId) => {
  return api.post(`/favorites/${songId}`);
};

/*
====================================
Remove Favorite
====================================
*/

export const removeFavorite = (songId) => {
  return api.delete(`/favorites/${songId}`);
};

/*
====================================
Check Favorite
====================================
*/

export const checkFavorite = (songId) => {
  return api.get(`/favorites/check/${songId}`);
};

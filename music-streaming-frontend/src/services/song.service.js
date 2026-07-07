import api from "./api";

/*
====================================
Get All Songs
====================================
*/
export const getSongs = (params) => {
  return api.get("/songs", { params });
};

/*
====================================
Get Song By Id
====================================
*/
export const getSongById = (songId) => {
  return api.get(`/songs/${songId}`);
};

/*
====================================
Search Songs
====================================
*/
export const searchSongs = (query) => {
  return api.get("/songs/search", {
    params: { q: query },
  });
};

/*
====================================
Play Song
====================================
*/
export const playSong = (songId) => {
  return api.post(`/songs/${songId}/play`);
};

/*
====================================
Create Song
====================================
*/
export const createSong = (formData) => {
  return api.post("/songs", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

/*
====================================
Update Song
====================================
*/
export const updateSong = (songId, data) => {
  return api.put(`/songs/${songId}`, data);
};

/*
====================================
Delete Song
====================================
*/
export const deleteSong = (songId) => {
  return api.delete(`/songs/${songId}`);
};

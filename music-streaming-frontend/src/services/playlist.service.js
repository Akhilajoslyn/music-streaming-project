import api from "./api";

/*
====================================
Create Playlist
====================================
*/

export const createPlaylist = (data) => {
  return api.post("/playlists", data);
};

/*
====================================
Get Playlists
====================================
*/

export const getPlaylists = (params) => {
  return api.get("/playlists", {
    params,
  });
};

/*
====================================
Get Playlist By Id
====================================
*/

export const getPlaylistById = (playlistId) => {
  return api.get(`/playlists/${playlistId}`);
};

/*
====================================
Update Playlist
====================================
*/

export const updatePlaylist = (
  playlistId,

  data,
) => {
  return api.put(
    `/playlists/${playlistId}`,

    data,
  );
};

/*
====================================
Delete Playlist
====================================
*/

export const deletePlaylist = (playlistId) => {
  return api.delete(`/playlists/${playlistId}`);
};

/*
====================================
Add Song
====================================
*/

export const addSongToPlaylist = (
  playlistId,

  songId,
) => {
  return api.post(`/playlists/${playlistId}/songs/${songId}`);
};

/*
====================================
Remove Song
====================================
*/

export const removeSongFromPlaylist = (
  playlistId,

  songId,
) => {
  return api.delete(`/playlists/${playlistId}/songs/${songId}`);
};

/*
====================================
Get Playlist Songs
====================================
*/

export const getPlaylistSongs = (playlistId) => {
  return api.get(`/playlists/${playlistId}/songs`);
};

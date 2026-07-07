const asyncHandler = require("../utils/asyncHandler");

const ApiResponse = require("../utils/ApiResponse");

const {
  createPlaylist,
  getUserPlaylists,
  getPlaylistById,
  updatePlaylist,
  deletePlaylist,
  addSongToPlaylist,
  removeSongFromPlaylist,
  getPlaylistSongs,
} = require("../services/playlist.service");

/*
====================================
Create Playlist
====================================
*/

const createPlaylistController = asyncHandler(async (req, res) => {
  const playlist = await createPlaylist(req.user._id, req.body);

  return res
    .status(201)
    .json(new ApiResponse(201, playlist, "Playlist Created Successfully"));
});

/*
====================================
Get User Playlists
====================================
*/

const getUserPlaylistsController = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;

  const limit = parseInt(req.query.limit) || 10;

  const sort = req.query.sort || "createdAt";

  const search = req.query.search || "";

  const isPublic = req.query.isPublic;

  const result = await getUserPlaylists(req.user._id, {
    page,
    limit,
    sort,
    search,
    isPublic,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, result, "Playlists Fetched Successfully"));
});

/*
====================================
Get Playlist By Id
====================================
*/

const getPlaylistByIdController = asyncHandler(async (req, res) => {
  const playlist = await getPlaylistById(req.params.playlistId);

  return res
    .status(200)
    .json(new ApiResponse(200, playlist, "Playlist Fetched Successfully"));
});

/*
====================================
Update Playlist
====================================
*/

const updatePlaylistController = asyncHandler(async (req, res) => {
  const playlist = await updatePlaylist(
    req.params.playlistId,
    req.user._id,
    req.body,
  );

  return res
    .status(200)
    .json(new ApiResponse(200, playlist, "Playlist Updated Successfully"));
});

/*
====================================
Delete Playlist
====================================
*/

const deletePlaylistController = asyncHandler(async (req, res) => {
  const result = await deletePlaylist(req.params.playlistId, req.user._id);

  return res
    .status(200)
    .json(new ApiResponse(200, result, "Playlist Deleted Successfully"));
});

/*
====================================
Add Song To Playlist
====================================
*/

const addSongController = asyncHandler(async (req, res) => {
  const playlist = await addSongToPlaylist(
    req.params.playlistId,
    req.user._id,
    req.params.songId,
  );

  return res
    .status(200)
    .json(new ApiResponse(200, playlist, "Song Added Successfully"));
});

/*
====================================
Remove Song From Playlist
====================================
*/

const removeSongController = asyncHandler(async (req, res) => {
  const playlist = await removeSongFromPlaylist(
    req.params.playlistId,
    req.user._id,
    req.params.songId,
  );

  return res
    .status(200)
    .json(new ApiResponse(200, playlist, "Song Removed Successfully"));
});

/*
====================================
Get Playlist Songs
====================================
*/

const getPlaylistSongsController = asyncHandler(async (req, res) => {
  const songs = await getPlaylistSongs(req.params.playlistId, req.user._id);

  return res
    .status(200)
    .json(new ApiResponse(200, songs, "Playlist Songs Fetched Successfully"));
});

module.exports = {
  createPlaylistController,

  getUserPlaylistsController,

  getPlaylistByIdController,

  updatePlaylistController,

  deletePlaylistController,

  addSongController,

  removeSongController,

  getPlaylistSongsController,
};

const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");

const validate = require("../middleware/validate.middleware");

const { createPlaylistSchema } = require("../validators/playlist.validator");

const {
  createPlaylistController,
  getUserPlaylistsController,
  getPlaylistByIdController,
  updatePlaylistController,
  deletePlaylistController,
  addSongController,
  removeSongController,
  getPlaylistSongsController,
} = require("../controllers/playlist.controller");

/*
====================================
Create Playlist
====================================
*/

router.post(
  "/",
  authMiddleware,
  validate(createPlaylistSchema),
  createPlaylistController,
);

/*
====================================
Get User Playlists
====================================
*/

router.get("/", authMiddleware, getUserPlaylistsController);

/*
====================================
Get Playlist By Id
====================================
*/

router.get("/:playlistId", authMiddleware, getPlaylistByIdController);

/*
====================================
Update Playlist
====================================
*/

router.put("/:playlistId", authMiddleware, updatePlaylistController);

/*
====================================
Delete Playlist
====================================
*/

router.delete("/:playlistId", authMiddleware, deletePlaylistController);

/*
====================================
Add Song To Playlist
====================================
*/

router.post("/:playlistId/songs/:songId", authMiddleware, addSongController);

/*
====================================
Remove Song From Playlist
====================================
*/

router.delete(
  "/:playlistId/songs/:songId",
  authMiddleware,
  removeSongController,
);

/*
====================================
Get Playlist Songs
====================================
*/

router.get("/:playlistId/songs", authMiddleware, getPlaylistSongsController);

module.exports = router;

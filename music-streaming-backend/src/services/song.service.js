const mm = require("music-metadata");

const Song = require("../models/Song");

const createNotification = require("../utils/createNotification");

const ApiError = require("../utils/ApiError");

const uploadToCloudinary = require("../utils/uploadToCloudinary");

const History = require("../models/History");

const Favorite = require("../models/Favorite");

const Playlist = require("../models/Playlist");

/*
====================================
Create Song
====================================
*/

const createSong = async (songData) => {
  let audioUrl = "";
  let coverImage = "";
  let duration = 0;

  /*
    ====================================
    Read Audio Metadata
    ====================================
    */

  if (songData.audioBuffer) {
    const metadata = await mm.parseBuffer(songData.audioBuffer, "audio/mpeg");

    duration = Math.round(metadata.format.duration || 0);

    const uploadedAudio = await uploadToCloudinary(
      songData.audioBuffer,
      "music-streaming/songs",
      "video",
    );

    audioUrl = uploadedAudio.secure_url;
  }

  /*
    ====================================
    Upload Cover
    ====================================
    */

  if (songData.coverBuffer) {
    const uploadedImage = await uploadToCloudinary(
      songData.coverBuffer,
      "music-streaming/song-covers",
      "image",
    );

    coverImage = uploadedImage.secure_url;
  }

  /*
    ====================================
    Create Song
    ====================================
    */

  const song = await Song.create({
    title: songData.title,

    artist: songData.artist,

    album: songData.album,

    genre: songData.genre,

    audioUrl,

    coverImage,

    duration,
  });

  await createNotification(
    "New Song Added",

    `${song.title} is now available`,

    "SONG",
  );

  return song;
};
/*
====================================
Get All Songs
====================================
*/
/*
====================================
Get All Songs
(Pagination + Sorting + Filtering)
====================================
*/
const getSongs = async ({ page, limit, sort, artist, album, genre }) => {
  const filter = {};

  if (artist) {
    filter.artist = artist;
  }

  if (album) {
    filter.album = album;
  }

  if (genre) {
    filter.genre = genre;
  }

  let sortOption = {};

  switch (sort) {
    case "title":
      sortOption = {
        title: 1,
      };
      break;

    case "plays":
      sortOption = {
        plays: -1,
      };
      break;

    case "createdAt":
    default:
      sortOption = {
        createdAt: -1,
      };
  }

  const totalSongs = await Song.countDocuments(filter);

  const songs = await Song.find(filter)

    .select("-__v")

    .populate("artist", "name image")

    .populate("album", "title coverImage")

    .populate("genre", "name")

    .sort(sortOption)

    .skip((page - 1) * limit)

    .limit(limit);

  return {
    songs,

    pagination: {
      currentPage: page,

      limit,

      totalSongs,

      totalPages: Math.ceil(totalSongs / limit),
    },
  };
};

/*
====================================
Get Song By ID
====================================
*/
const getSongById = async (songId) => {
  const song = await Song.findById(songId)

    .select("-__v")

    .populate("artist", "name image")

    .populate("album", "title coverImage")

    .populate("genre", "name");

  if (!song) {
    throw new ApiError(404, "Song Not Found");
  }

  return song;
};

/*
====================================
Search Songs
====================================
*/
const searchSongs = async (searchTerm) => {
  const songs = await Song.find()

    .populate("artist", "name image")

    .populate("album", "title coverImage")

    .populate("genre", "name");

  return songs.filter(
    (song) =>
      song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.artist?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.album?.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.genre?.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );
};

/*
====================================
Update Song
====================================
*/

const updateSong = async (songId, updateData) => {
  const song = await Song.findById(songId);

  if (!song) {
    throw new ApiError(404, "Song Not Found");
  }

  /*
    ===============================
    Update Audio
    ===============================
    */

  if (updateData.audioBuffer) {
    const metadata = await mm.parseBuffer(updateData.audioBuffer, "audio/mpeg");

    song.duration = Math.round(metadata.format.duration || 0);

    const uploadedAudio = await uploadToCloudinary(
      updateData.audioBuffer,
      "music-streaming/songs",
      "video",
    );

    song.audioUrl = uploadedAudio.secure_url;
  }

  /*
    ===============================
    Update Cover
    ===============================
    */

  if (updateData.coverBuffer) {
    const uploadedCover = await uploadToCloudinary(
      updateData.coverBuffer,
      "music-streaming/song-covers",
      "image",
    );

    song.coverImage = uploadedCover.secure_url;
  }

  /*
    ===============================
    Update Fields
    ===============================
    */

  if (updateData.title) song.title = updateData.title;

  if (updateData.artist) song.artist = updateData.artist;

  if (updateData.album) song.album = updateData.album;

  if (updateData.genre) song.genre = updateData.genre;

  await song.save();

  return await Song.findById(song._id)
    .populate("artist", "name image")
    .populate("album", "title coverImage")
    .populate("genre", "name");
};

/*
====================================
Delete Song
====================================
*/
const deleteSong = async (songId) => {
  const song = await Song.findById(songId);

  if (!song) {
    throw new ApiError(
      404,

      "Song Not Found",
    );
  }

  /*
    ====================================
    Delete Song
    ====================================
    */

  await Song.findByIdAndDelete(songId);

  /*
    ====================================
    Remove From Favorites
    ====================================
    */

  await Favorite.deleteMany({
    song: songId,
  });

  /*
    ====================================
    Remove From History
    ====================================
    */

  await History.deleteMany({
    song: songId,
  });

  /*
    ====================================
    Remove From Playlists
    ====================================
    */

  await Playlist.updateMany(
    {},

    {
      $pull: {
        songs: songId,
      },
    },
  );

  return {
    message: "Song Deleted Successfully",
  };
};
/*
====================================
Increment Play Count
====================================
*/
const playSong = async (songId, userId) => {
  const song = await Song.findByIdAndUpdate(
    songId,
    {
      $inc: {
        plays: 1,
      },
    },
    {
      new: true,
    },
  )

    .populate("artist", "name image")

    .populate("album", "title coverImage")

    .populate("genre", "name");

  if (!song) {
    throw new ApiError(404, "Song Not Found");
  }

  if (userId) {
    await History.create({
      user: userId,
      song: songId,
    });
  }

  return song;
};

module.exports = {
  createSong,
  getSongs,
  getSongById,
  searchSongs,
  updateSong,
  deleteSong,
  playSong,
};

const Song = require("../models/Song");
const Artist = require("../models/Artist");
const Album = require("../models/Album");
const Genre = require("../models/Genre");

/*
====================================
Global Search
====================================
*/

const globalSearch = async (query) => {
  const regex = {
    $regex: query,

    $options: "i",
  };

  // ==========================
  // Search Songs
  // ==========================

  const songs = await Song.find({
    title: regex,
  })

    .populate("artist", "name image")

    .populate("album", "title coverImage")

    .populate("genre", "name");

  // ==========================
  // Search Artists
  // ==========================

  const artists = await Artist.find({
    name: regex,
  });

  // ==========================
  // Search Albums
  // ==========================

  const albums = await Album.find({
    title: regex,
  }).populate(
    "artist",

    "name image",
  );

  // ==========================
  // Search Genres
  // ==========================

  const genres = await Genre.find({
    name: regex,
  });

  // ==========================
  // Songs By Artists
  // ==========================

  let artistSongs = [];

  if (artists.length > 0) {
    artistSongs = await Song.find({
      artist: {
        $in: artists.map((artist) => artist._id),
      },
    })

      .populate("artist", "name image")

      .populate("album", "title coverImage")

      .populate("genre", "name");
  }

  // ==========================
  // Songs By Albums
  // ==========================

  let albumSongs = [];

  if (albums.length > 0) {
    albumSongs = await Song.find({
      album: {
        $in: albums.map((album) => album._id),
      },
    })

      .populate("artist", "name image")

      .populate("album", "title coverImage")

      .populate("genre", "name");
  }

  // ==========================
  // Songs By Genres
  // ==========================

  let genreSongs = [];

  if (genres.length > 0) {
    genreSongs = await Song.find({
      genre: {
        $in: genres.map((genre) => genre._id),
      },
    })

      .populate("artist", "name image")

      .populate("album", "title coverImage")

      .populate("genre", "name");
  }

  return {
    songs,

    artists,

    albums,

    genres,

    artistSongs,

    albumSongs,

    genreSongs,

    totalResults:
      songs.length +
      artists.length +
      albums.length +
      genres.length +
      artistSongs.length +
      albumSongs.length +
      genreSongs.length,
  };
};

module.exports = {
  globalSearch,
};

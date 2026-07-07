const Album = require("../models/Album");

const Song = require("../models/Song");

const Favorite = require("../models/Favorite");

const History = require("../models/History");

const Playlist = require("../models/Playlist");

const createNotification = require("../utils/createNotification");

const ApiError = require("../utils/ApiError");

const uploadToCloudinary = require("../utils/uploadToCloudinary");

/*
====================================
Create Album
====================================
*/
const createAlbum = async (albumData) => {
  const { imageBuffer, ...data } = albumData;

  let imageUrl = "";

  if (imageBuffer) {
    const uploaded = await uploadToCloudinary(
      imageBuffer,
      "music-streaming/albums",
    );

    imageUrl = uploaded.secure_url;
  }

  const album = await Album.create({
    ...data,

    coverImage: imageUrl,
  });

  await createNotification(
    "New Album Released",

    `${album.title} has been released`,

    "ALBUM",
  );

  return album;
};

/*
====================================
Get All Albums
(Pagination + Sorting + Search)
====================================
*/
const getAlbums = async ({ page, limit, sort, search }) => {
  const filter = {};

  if (search) {
    filter.title = {
      $regex: search,
      $options: "i",
    };
  }

  let sortOption = {};

  switch (sort) {
    case "title":
      sortOption = {
        title: 1,
      };
      break;

    case "releaseDate":
      sortOption = {
        releaseDate: -1,
      };
      break;

    case "createdAt":
    default:
      sortOption = {
        createdAt: -1,
      };
  }

  const totalAlbums = await Album.countDocuments(filter);

  const albums = await Album.find(filter)

    .select("-__v")

    .populate("artist", "name image")

    .sort(sortOption)

    .skip((page - 1) * limit)

    .limit(limit);

  return {
    albums,

    pagination: {
      currentPage: page,

      limit,

      totalAlbums,

      totalPages: Math.ceil(totalAlbums / limit),
    },
  };
};

/*
====================================
Get Album By ID
====================================
*/
const getAlbumById = async (albumId) => {
  const album = await Album.findById(albumId).populate("artist", "name image");

  if (!album) {
    throw new ApiError(404, "Album Not Found");
  }

  const songs = await Song.find({
    album: albumId,

    isActive: true,
  })

    .populate("artist", "name image")

    .populate("genre", "name")

    .sort({
      createdAt: 1,
    });

  return {
    album,

    songs,

    totalSongs: songs.length,
  };
};

/*
====================================
Search Albums
====================================
*/

const searchAlbums = async (searchTerm) => {
  return await Album.find({
    title: {
      $regex: searchTerm,

      $options: "i",
    },
  })

    .select("-__v")

    .populate(
      "artist",

      "name image",
    );
};

/*
====================================
Update Album
====================================
*/
const updateAlbum = async (albumId, albumData) => {
  const album = await Album.findById(albumId);

  if (!album) {
    throw new ApiError(404, "Album Not Found");
  }

  if (albumData.imageBuffer) {
    const uploaded = await uploadToCloudinary(
      albumData.imageBuffer,
      "music-streaming/albums",
    );

    album.coverImage = uploaded.secure_url;
  }

  if (albumData.title) {
    album.title = albumData.title;
  }

  if (albumData.description) {
    album.description = albumData.description;
  }

  if (albumData.artist) {
    album.artist = albumData.artist;
  }

  if (albumData.releaseDate) {
    album.releaseDate = albumData.releaseDate;
  }

  await album.save();

  return await Album.findById(album._id)

    .populate("artist", "name image");
};

/*
====================================
Delete Album
====================================
*/
const deleteAlbum = async (albumId) => {
  const album = await Album.findById(albumId);

  if (!album) {
    throw new ApiError(
      404,

      "Album Not Found",
    );
  }

  /*
    ====================================
    Get All Songs Of Album
    ====================================
    */

  const songs = await Song.find({
    album: albumId,
  }).select("_id");

  const songIds = songs.map((song) => song._id);

  /*
    ====================================
    Delete Songs
    ====================================
    */

  await Song.deleteMany({
    album: albumId,
  });

  /*
    ====================================
    Delete Favorites
    ====================================
    */

  await Favorite.deleteMany({
    song: {
      $in: songIds,
    },
  });

  /*
    ====================================
    Delete History
    ====================================
    */

  await History.deleteMany({
    song: {
      $in: songIds,
    },
  });

  /*
    ====================================
    Remove Songs From Playlists
    ====================================
    */

  await Playlist.updateMany(
    {},

    {
      $pull: {
        songs: {
          $in: songIds,
        },
      },
    },
  );

  /*
    ====================================
    Delete Album
    ====================================
    */

  await Album.findByIdAndDelete(albumId);

  return {
    message: "Album Deleted Successfully",
  };
};

module.exports = {
  createAlbum,

  getAlbums,

  getAlbumById,

  searchAlbums,

  updateAlbum,

  deleteAlbum,
};

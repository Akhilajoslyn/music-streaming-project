const Artist = require("../models/Artist");
const ApiError = require("../utils/ApiError");
const uploadToCloudinary = require("../utils/uploadToCloudinary");
const createNotification = require("../utils/createNotification");
const Song = require("../models/Song");
const Album = require("../models/Album");

const Favorite = require("../models/Favorite");

const History = require("../models/History");

const Playlist = require("../models/Playlist");

/*
====================================
Create Artist
====================================
*/
const createArtist = async (artistData) => {
  const existingArtist = await Artist.findOne({
    name: artistData.name,
  });

  if (existingArtist) {
    throw new ApiError(409, "Artist already exists");
  }

  let imageUrl = "";

  if (artistData.imageBuffer) {
    const uploadedImage = await uploadToCloudinary(
      artistData.imageBuffer,
      "music-streaming/artists",
      "image",
    );

    imageUrl = uploadedImage.secure_url;
  }

  const artist = await Artist.create({
    name: artistData.name,

    bio: artistData.bio,

    image: imageUrl,

    genres: artistData.genres || [],
  });

  await createNotification(
    "New Artist Added",

    `${artist.name} joined Musicify`,

    "ARTIST",
  );

  return artist;
};

/*
====================================
Get All Artists
(Pagination + Sorting + Search)
====================================
*/
const getArtists = async ({ page, limit, sort, search }) => {
  const filter = {};

  if (search) {
    filter.name = {
      $regex: search,
      $options: "i",
    };
  }

  let sortOption = {};

  switch (sort) {
    case "name":
      sortOption = {
        name: 1,
      };
      break;

    case "followers":
      sortOption = {
        followers: -1,
      };
      break;

    case "createdAt":
    default:
      sortOption = {
        createdAt: -1,
      };
  }

  const totalArtists = await Artist.countDocuments(filter);

  const artists = await Artist.find(filter)

    .select("-__v")

    .populate("genres", "name")

    .sort(sortOption)

    .skip((page - 1) * limit)

    .limit(limit);

  return {
    artists,

    pagination: {
      currentPage: page,

      limit,

      totalArtists,

      totalPages: Math.ceil(totalArtists / limit),
    },
  };
};

/*
====================================
Get Artist By ID
====================================
*/
const getArtistById = async (artistId) => {
  const artist = await Artist.findById(artistId).populate("genres", "name");

  if (!artist) {
    throw new ApiError(404, "Artist Not Found");
  }

  const songs = await Song.find({
    artist: artistId,

    isActive: true,
  })

    .populate("album", "title coverImage")

    .populate("genre", "name")

    .sort({
      createdAt: -1,
    });

  const albums = await Album.find({
    artist: artistId,

    isActive: true,
  })

    .sort({
      releaseDate: -1,
    });

  return {
    artist,

    songs,

    albums,

    totalSongs: songs.length,

    totalAlbums: albums.length,
  };
};
/*
====================================
Update Artist
====================================
*/
const updateArtist = async (artistId, artistData) => {
  const artist = await Artist.findById(artistId);

  if (!artist) {
    throw new ApiError(404, "Artist Not Found");
  }

  if (artistData.imageBuffer) {
    const uploadedImage = await uploadToCloudinary(
      artistData.imageBuffer,
      "music-streaming/artists",
      "image",
    );

    artist.image = uploadedImage.secure_url;
  }

  if (artistData.name) {
    artist.name = artistData.name;
  }

  if (artistData.bio) {
    artist.bio = artistData.bio;
  }

  if (artistData.genres) {
    artist.genres = artistData.genres;
  }

  await artist.save();

  return artist;
};

/*
====================================
Delete Artist
====================================
*/
const deleteArtist = async (artistId) => {
  const artist = await Artist.findById(artistId);

  if (!artist) {
    throw new ApiError(
      404,

      "Artist Not Found",
    );
  }

  /*
    ====================================
    Get Albums
    ====================================
    */

  const albums = await Album.find({
    artist: artistId,
  }).select("_id");

  const albumIds = albums.map((album) => album._id);

  /*
    ====================================
    Get Songs
    ====================================
    */

  const songs = await Song.find({
    artist: artistId,
  }).select("_id");

  const songIds = songs.map((song) => song._id);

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
    Delete Songs
    ====================================
    */

  await Song.deleteMany({
    artist: artistId,
  });

  /*
    ====================================
    Delete Albums
    ====================================
    */

  await Album.deleteMany({
    artist: artistId,
  });

  /*
    ====================================
    Delete Artist
    ====================================
    */

  await Artist.findByIdAndDelete(artistId);

  return {
    message: "Artist Deleted Successfully",
  };
};

/*
====================================
Search Artists
====================================
*/

const searchArtists = async (searchTerm) => {
  return await Artist.find({
    name: {
      $regex: searchTerm,

      $options: "i",
    },
  }).select("-__v");
};

module.exports = {
  createArtist,
  getArtists,
  getArtistById,
  updateArtist,
  deleteArtist,
  searchArtists,
};

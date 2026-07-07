const Playlist = require("../models/Playlist");

const ApiError = require("../utils/ApiError");

/*
====================================
Create Playlist
====================================
*/

const createPlaylist = async (userId, playlistData) => {
  return await Playlist.create({
    name: playlistData.name,

    description: playlistData.description,

    coverImage: playlistData.coverImage,

    user: userId,

    isPublic: playlistData.isPublic ?? true,
  });
};

/*
====================================
Get User Playlists
(Pagination + Sorting + Search + Filter)
====================================
*/

const getUserPlaylists = async (
  userId,
  { page, limit, sort, search, isPublic },
) => {
  const filter = {
    user: userId,
  };

  if (search) {
    filter.name = {
      $regex: search,

      $options: "i",
    };
  }

  if (isPublic !== undefined) {
    filter.isPublic = isPublic === "true";
  }

  let sortOption = {};

  switch (sort) {
    case "name":
      sortOption = {
        name: 1,
      };

      break;

    case "createdAt":

    default:
      sortOption = {
        createdAt: -1,
      };
  }

  const totalPlaylists = await Playlist.countDocuments(filter);

  const playlists = await Playlist.find(filter)

    .select("-__v")

    .populate({
      path: "songs",

      populate: [
        {
          path: "artist",

          select: "name image",
        },

        {
          path: "album",

          select: "title coverImage",
        },

        {
          path: "genre",

          select: "name",
        },
      ],
    })

    .sort(sortOption)

    .skip((page - 1) * limit)

    .limit(limit);

  return {
    playlists,

    pagination: {
      currentPage: page,

      limit,

      totalPlaylists,

      totalPages: Math.ceil(totalPlaylists / limit),
    },
  };
};

/*
====================================
Get Playlist By ID
====================================
*/

const getPlaylistById = async (playlistId) => {
  const playlist = await Playlist.findById(playlistId)

    .populate({
      path: "songs",

      populate: [
        {
          path: "artist",

          select: "name image",
        },

        {
          path: "album",

          select: "title coverImage",
        },

        {
          path: "genre",

          select: "name",
        },
      ],
    })

    .populate(
      "user",

      "name email",
    );

  if (!playlist) {
    throw new ApiError(
      404,

      "Playlist Not Found",
    );
  }

  return playlist;
};

/*
====================================
Update Playlist
====================================
*/

const updatePlaylist = async (playlistId, userId, updateData) => {
  const playlist = await Playlist.findOne({
    _id: playlistId,

    user: userId,
  });

  if (!playlist) {
    throw new ApiError(
      404,

      "Playlist Not Found",
    );
  }

  if (updateData.name !== undefined) {
    playlist.name = updateData.name;
  }

  if (updateData.description !== undefined) {
    playlist.description = updateData.description;
  }

  if (updateData.coverImage !== undefined) {
    playlist.coverImage = updateData.coverImage;
  }

  if (updateData.isPublic !== undefined) {
    playlist.isPublic = updateData.isPublic;
  }

  await playlist.save();

  return playlist;
};

/*
====================================
Delete Playlist
====================================
*/

const deletePlaylist = async (playlistId, userId) => {
  const playlist = await Playlist.findOne({
    _id: playlistId,

    user: userId,
  });

  if (!playlist) {
    throw new ApiError(
      404,

      "Playlist Not Found",
    );
  }

  await Playlist.findByIdAndDelete(playlistId);

  return {
    message: "Playlist Deleted Successfully",
  };
};

/*
====================================
Add Song
====================================
*/

const addSongToPlaylist = async (playlistId, userId, songId) => {
  const playlist = await Playlist.findOne({
    _id: playlistId,

    user: userId,
  });

  if (!playlist) {
    throw new ApiError(
      404,

      "Playlist Not Found",
    );
  }

  const exists = playlist.songs.some((song) => song.toString() === songId);

  if (!exists) {
    playlist.songs.push(songId);
  }

  await playlist.save();

  return await playlist.populate({
    path: "songs",

    populate: [
      {
        path: "artist",

        select: "name image",
      },

      {
        path: "album",

        select: "title coverImage",
      },

      {
        path: "genre",

        select: "name",
      },
    ],
  });
};

/*
====================================
Remove Song
====================================
*/

const removeSongFromPlaylist = async (playlistId, userId, songId) => {
  const playlist = await Playlist.findOne({
    _id: playlistId,

    user: userId,
  });

  if (!playlist) {
    throw new ApiError(
      404,

      "Playlist Not Found",
    );
  }

  playlist.songs = playlist.songs.filter((song) => song.toString() !== songId);

  await playlist.save();

  return await playlist.populate({
    path: "songs",

    populate: [
      {
        path: "artist",

        select: "name image",
      },

      {
        path: "album",

        select: "title coverImage",
      },

      {
        path: "genre",

        select: "name",
      },
    ],
  });
};

/*
====================================
Get Playlist Songs
====================================
*/

const getPlaylistSongs = async (playlistId, userId) => {
  const playlist = await Playlist.findOne({
    _id: playlistId,

    user: userId,
  })

    .populate({
      path: "songs",

      populate: [
        {
          path: "artist",

          select: "name image",
        },

        {
          path: "album",

          select: "title coverImage",
        },

        {
          path: "genre",

          select: "name",
        },
      ],
    });

  if (!playlist) {
    throw new ApiError(
      404,

      "Playlist Not Found",
    );
  }

  return playlist.songs;
};

module.exports = {
  createPlaylist,

  getUserPlaylists,

  getPlaylistById,

  updatePlaylist,

  deletePlaylist,

  addSongToPlaylist,

  removeSongFromPlaylist,

  getPlaylistSongs,
};

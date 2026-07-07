const User = require("../models/User");

const Song = require("../models/Song");

const Artist = require("../models/Artist");

const Album = require("../models/Album");

const Genre = require("../models/Genre");

const Playlist = require("../models/Playlist");

const Favorite = require("../models/Favorite");

const History = require("../models/History");

/*
====================================
Dashboard Statistics
====================================
*/

const getDashboardStats = async () => {
  const [
    totalUsers,

    totalSongs,

    totalArtists,

    totalAlbums,

    totalGenres,

    totalPlaylists,

    totalFavorites,

    totalHistory,

    recentSongs,

    topSongs,
  ] = await Promise.all([
    User.countDocuments(),

    Song.countDocuments(),

    Artist.countDocuments(),

    Album.countDocuments(),

    Genre.countDocuments(),

    Playlist.countDocuments(),

    Favorite.countDocuments(),

    History.countDocuments(),

    Song.find()

      .sort({
        createdAt: -1,
      })

      .limit(5)

      .populate(
        "artist",

        "name",
      ),

    Song.find()

      .sort({
        plays: -1,
      })

      .limit(5)

      .populate(
        "artist",

        "name",
      )

      .select("title plays artist"),
  ]);

  const playStats = await Song.aggregate([
    {
      $group: {
        _id: null,

        totalPlays: {
          $sum: "$plays",
        },
      },
    },
  ]);

  return {
    totalUsers,

    totalSongs,

    totalArtists,

    totalAlbums,

    totalGenres,

    totalPlaylists,

    totalFavorites,

    totalHistory,

    totalPlays: playStats.length ? playStats[0].totalPlays : 0,

    recentSongs,

    topSongs,
  };
};

module.exports = {
  getDashboardStats,
};

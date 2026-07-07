const Favorite = require("../models/Favorite");

/*
====================================
Add To Favorites
====================================
*/

const addToFavorites = async (userId, songId) => {
  const exists = await Favorite.findOne({
    user: userId,

    song: songId,
  });

  if (exists) {
    throw new Error("Song already exists in favorites");
  }

  const favorite = await Favorite.create({
    user: userId,

    song: songId,
  });

  return favorite;
};

/*
====================================
Remove From Favorites
====================================
*/

const removeFromFavorites = async (userId, songId) => {
  await Favorite.findOneAndDelete({
    user: userId,

    song: songId,
  });
};

/*
====================================
Get User Favorites
====================================
*/

const getFavorites = async (userId) => {
  return await Favorite.find({
    user: userId,
  })

    .populate({
      path: "song",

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
Check Favorite
====================================
*/

const checkFavorite = async (userId, songId) => {
  const favorite = await Favorite.findOne({
    user: userId,

    song: songId,
  });

  return {
    isFavorite: !!favorite,
  };
};

module.exports = {
  addToFavorites,

  removeFromFavorites,

  getFavorites,

  checkFavorite,
};

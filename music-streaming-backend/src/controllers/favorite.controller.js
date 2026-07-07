const asyncHandler = require("../utils/asyncHandler");

const ApiResponse = require("../utils/ApiResponse");

const {
  addToFavorites,

  removeFromFavorites,

  getFavorites,

  checkFavorite,
} = require("../services/favorite.service");

/*
====================================
Add To Favorites
====================================
*/

const addFavoriteController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const favorite = await addToFavorites(
      req.user._id,

      req.params.songId,
    );

    return res.status(201).json(
      new ApiResponse(
        201,

        favorite,

        "Song Added To Favorites",
      ),
    );
  },
);

/*
====================================
Remove Favorite
====================================
*/

const removeFavoriteController = asyncHandler(
  async (
    req,

    res,
  ) => {
    await removeFromFavorites(
      req.user._id,

      req.params.songId,
    );

    return res.status(200).json(
      new ApiResponse(
        200,

        null,

        "Song Removed From Favorites",
      ),
    );
  },
);

/*
====================================
Get Favorites
====================================
*/

const getFavoritesController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const favorites = await getFavorites(req.user._id);

    return res.status(200).json(
      new ApiResponse(
        200,

        favorites,

        "Favorites Fetched Successfully",
      ),
    );
  },
);

/*
====================================
Check Favorite
====================================
*/

const checkFavoriteController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const result = await checkFavorite(
      req.user._id,

      req.params.songId,
    );

    return res.status(200).json(
      new ApiResponse(
        200,

        result,

        "Favorite Status",
      ),
    );
  },
);

module.exports = {
  addFavoriteController,

  removeFavoriteController,

  getFavoritesController,

  checkFavoriteController,
};

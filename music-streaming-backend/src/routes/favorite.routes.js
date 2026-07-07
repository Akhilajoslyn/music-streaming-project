const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");

const {
  addFavoriteController,

  getFavoritesController,

  removeFavoriteController,

  checkFavoriteController,
} = require("../controllers/favorite.controller");

/*
====================================
Add To Favorites
====================================
*/

router.post(
  "/:songId",

  authMiddleware,

  addFavoriteController,
);

/*
====================================
Get Favorites
====================================
*/

router.get(
  "/",

  authMiddleware,

  getFavoritesController,
);

/*
====================================
Check Favorite
====================================
*/

router.get(
  "/check/:songId",

  authMiddleware,

  checkFavoriteController,
);

/*
====================================
Remove Favorite
====================================
*/

router.delete(
  "/:songId",

  authMiddleware,

  removeFavoriteController,
);

module.exports = router;

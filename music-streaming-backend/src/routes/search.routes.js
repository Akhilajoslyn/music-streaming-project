const express = require("express");

const router = express.Router();

const { globalSearchController } = require("../controllers/search.controller");

router.get(
  "/",

  globalSearchController,
);

module.exports = router;

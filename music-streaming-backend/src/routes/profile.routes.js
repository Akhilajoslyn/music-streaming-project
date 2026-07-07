const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");

const upload = require("../middleware/upload.middleware");

const validate = require("../middleware/validate.middleware");

const { updateProfileSchema } = require("../validators/profile.validator");

const {
  getProfileController,

  updateProfileController,

  updateProfileImageController,
} = require("../controllers/profile.controller");

/*
====================================
Profile
====================================
*/

router.get(
  "/",

  authMiddleware,

  getProfileController,
);

router.put(
  "/",

  authMiddleware,

  validate(updateProfileSchema),

  updateProfileController,
);

router.put(
  "/image",

  authMiddleware,

  upload.single("image"),

  updateProfileImageController,
);

module.exports = router;

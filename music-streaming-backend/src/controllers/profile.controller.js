const asyncHandler = require("../utils/asyncHandler");

const ApiResponse = require("../utils/ApiResponse");

const ApiError = require("../utils/ApiError");

const {
  getProfile,

  updateProfile,

  updateProfileImage,
} = require("../services/profile.service");

/*
====================================
Get Profile
====================================
*/

const getProfileController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const profile = await getProfile(req.user._id);

    return res.status(200).json(
      new ApiResponse(
        200,

        profile,

        "Profile Fetched Successfully",
      ),
    );
  },
);

/*
====================================
Update Profile
====================================
*/

const updateProfileController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const profile = await updateProfile(
      req.user._id,

      req.body,
    );

    return res.status(200).json(
      new ApiResponse(
        200,

        profile,

        "Profile Updated Successfully",
      ),
    );
  },
);

/*
====================================
Update Profile Image
====================================
*/

const updateProfileImageController = asyncHandler(
  async (
    req,

    res,
  ) => {
    if (!req.file) {
      throw new ApiError(
        400,

        "Please select an image.",
      );
    }

    const profile = await updateProfileImage(
      req.user._id,

      req.file,
    );

    return res.status(200).json(
      new ApiResponse(
        200,

        profile,

        "Profile Image Updated Successfully",
      ),
    );
  },
);

module.exports = {
  getProfileController,

  updateProfileController,

  updateProfileImageController,
};

const User = require("../models/User");

const ApiError = require("../utils/ApiError");

const cloudinary = require("../config/cloudinary");

const streamifier = require("streamifier");

/*
====================================
Get Profile
====================================
*/

const getProfile = async (userId) => {
  const user = await User.findById(userId)

    .select("-password -refreshToken -__v");

  if (!user) {
    throw new ApiError(
      404,

      "User Not Found",
    );
  }

  return user;
};

/*
====================================
Update Profile
====================================
*/

const updateProfile = async (userId, data) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(
      404,

      "User Not Found",
    );
  }

  if (data.name && data.name.trim()) {
    user.name = data.name.trim();
  }

  await user.save();

  return await User.findById(userId)

    .select("-password -refreshToken -__v");
};

/*
====================================
Update Profile Image
====================================
*/

const updateProfileImage = async (userId, file) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(
      404,

      "User Not Found",
    );
  }

  const uploadResult = await new Promise(
    (
      resolve,

      reject,
    ) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "music-streaming/profile",
        },

        (
          error,

          result,
        ) => {
          if (error) {
            return reject(error);
          }

          resolve(result);
        },
      );

      streamifier

        .createReadStream(file.buffer)

        .pipe(uploadStream);
    },
  );

  user.profileImage = uploadResult.secure_url;

  await user.save();

  return await User.findById(userId)

    .select("-password -refreshToken -__v");
};

module.exports = {
  getProfile,

  updateProfile,

  updateProfileImage,
};

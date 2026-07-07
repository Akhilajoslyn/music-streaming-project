const User = require("../models/User");

const ApiError = require("../utils/ApiError");

/*
====================================
Get All Users
====================================
*/

const getUsers = async () => {
  return await User.find()

    .select("-password -refreshToken -__v")

    .sort({
      createdAt: -1,
    });
};

/*
====================================
Search Users
====================================
*/

const searchUsers = async (query) => {
  return await User.find({
    $or: [
      {
        name: {
          $regex: query,

          $options: "i",
        },
      },

      {
        email: {
          $regex: query,

          $options: "i",
        },
      },
    ],
  })

    .select("-password -refreshToken -__v")

    .sort({
      createdAt: -1,
    });
};

/*
====================================
Update User Role
====================================
*/

const updateUserRole = async (
  currentUserId,

  userId,

  role,
) => {
  if (currentUserId === userId) {
    throw new ApiError(
      400,

      "You cannot change your own role.",
    );
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(
      404,

      "User Not Found",
    );
  }

  user.role = role;

  await user.save();

  return user;
};

/*
====================================
Toggle User Status
====================================
*/

const toggleUserStatus = async (
  currentUserId,

  userId,
) => {
  if (currentUserId === userId) {
    throw new ApiError(
      400,

      "You cannot block your own account.",
    );
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(
      404,

      "User Not Found",
    );
  }

  user.isBlocked = !user.isBlocked;

  await user.save();

  return user;
};

/*
====================================
Delete User
====================================
*/

const deleteUser = async (
  currentUserId,

  userId,
) => {
  if (currentUserId === userId) {
    throw new ApiError(
      400,

      "You cannot delete your own account.",
    );
  }

  const user = await User.findByIdAndDelete(userId);

  if (!user) {
    throw new ApiError(
      404,

      "User Not Found",
    );
  }

  return {
    message: "User Deleted Successfully",
  };
};
module.exports = {
  getUsers,

  searchUsers,

  updateUserRole,

  toggleUserStatus,

  deleteUser,
};

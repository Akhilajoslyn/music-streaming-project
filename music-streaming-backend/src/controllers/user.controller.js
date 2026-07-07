const asyncHandler = require("../utils/asyncHandler");

const ApiResponse = require("../utils/ApiResponse");

const {
  getUsers,

  searchUsers,

  updateUserRole,

  toggleUserStatus,

  deleteUser,
} = require("../services/user.service");

/*
====================================
Get All Users
====================================
*/

const getUsersController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const users = await getUsers();

    return res.status(200).json(
      new ApiResponse(
        200,

        {
          users,
        },

        "Users Fetched Successfully",
      ),
    );
  },
);

/*
====================================
Search Users
====================================
*/

const searchUsersController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const users = await searchUsers(req.query.q);

    return res.status(200).json(
      new ApiResponse(
        200,

        {
          users,
        },

        "Users Found Successfully",
      ),
    );
  },
);

/*
====================================
Update User Role
====================================
*/

const updateUserRoleController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const user = await updateUserRole(
      req.user._id.toString(),
      req.params.userId,
      req.body.role,
    );

    return res.status(200).json(
      new ApiResponse(
        200,

        user,

        "User Role Updated Successfully",
      ),
    );
  },
);

/*
====================================
Toggle User Status
====================================
*/

const toggleUserStatusController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const user = await toggleUserStatus(
      req.user._id.toString(),
      req.params.userId,
    );

    return res.status(200).json(
      new ApiResponse(
        200,

        user,

        "User Status Updated Successfully",
      ),
    );
  },
);

/*
====================================
Delete User
====================================
*/

const deleteUserController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const result = await deleteUser(req.user._id.toString(), req.params.userId);

    return res.status(200).json(
      new ApiResponse(
        200,

        result,

        "User Deleted Successfully",
      ),
    );
  },
);

module.exports = {
  getUsersController,

  searchUsersController,

  updateUserRoleController,

  toggleUserStatusController,

  deleteUserController,
};

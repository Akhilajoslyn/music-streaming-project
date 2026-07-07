const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");

const roleMiddleware = require("../middleware/role.middleware");

const {
  getUsersController,

  searchUsersController,

  updateUserRoleController,

  toggleUserStatusController,

  deleteUserController,
} = require("../controllers/user.controller");

/*
====================================
Get All Users
====================================
*/

router.get(
  "/",

  authMiddleware,

  roleMiddleware("ADMIN"),

  getUsersController,
);

/*
====================================
Search Users
====================================
*/

router.get(
  "/search",

  authMiddleware,

  roleMiddleware("ADMIN"),

  searchUsersController,
);

/*
====================================
Update User Role
====================================
*/

router.patch(
  "/:userId/role",

  authMiddleware,

  roleMiddleware("ADMIN"),

  updateUserRoleController,
);

/*
====================================
Toggle User Status
====================================
*/

router.patch(
  "/:userId/status",

  authMiddleware,

  roleMiddleware("ADMIN"),

  toggleUserStatusController,
);

/*
====================================
Delete User
====================================
*/

router.delete(
  "/:userId",

  authMiddleware,

  roleMiddleware("ADMIN"),

  deleteUserController,
);

module.exports = router;

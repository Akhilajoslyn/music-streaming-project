const express = require("express");

const router = express.Router();

const {
  getNotificationsController,

  markAsReadController,

  markAllAsReadController,

  deleteNotificationController,

  deleteAllNotificationsController,
} = require("../controllers/notification.controller");

const auth = require("../middleware/auth.middleware");

/*
====================================
Notification Routes
====================================
*/

router.get(
  "/",

  auth,

  getNotificationsController,
);

router.patch(
  "/:notificationId/read",

  auth,

  markAsReadController,
);

router.patch(
  "/read-all",

  auth,

  markAllAsReadController,
);

router.delete(
  "/:notificationId",

  auth,

  deleteNotificationController,
);

router.delete(
  "/",

  auth,

  deleteAllNotificationsController,
);

module.exports = router;

const asyncHandler = require("../utils/asyncHandler");

const ApiResponse = require("../utils/ApiResponse");

const {
  getNotifications,

  markAsRead,

  markAllAsRead,

  deleteNotification,

  deleteAllNotifications,
} = require("../services/notification.service");

/*
====================================
Get All Notifications
====================================
*/

const getNotificationsController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const notifications = await getNotifications();

    return res.status(200).json(
      new ApiResponse(
        200,

        notifications,

        "Notifications Fetched Successfully",
      ),
    );
  },
);

/*
====================================
Mark Notification As Read
====================================
*/

const markAsReadController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const notification = await markAsRead(req.params.notificationId);

    return res.status(200).json(
      new ApiResponse(
        200,

        notification,

        "Notification Marked As Read",
      ),
    );
  },
);

/*
====================================
Mark All Notifications As Read
====================================
*/

const markAllAsReadController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const result = await markAllAsRead();

    return res.status(200).json(
      new ApiResponse(
        200,

        result,

        "All Notifications Marked As Read",
      ),
    );
  },
);

/*
====================================
Delete Notification
====================================
*/

const deleteNotificationController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const result = await deleteNotification(req.params.notificationId);

    return res.status(200).json(
      new ApiResponse(
        200,

        result,

        "Notification Deleted Successfully",
      ),
    );
  },
);

/*
====================================
Delete All Notifications
====================================
*/

const deleteAllNotificationsController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const result = await deleteAllNotifications();

    return res.status(200).json(
      new ApiResponse(
        200,

        result,

        "All Notifications Deleted Successfully",
      ),
    );
  },
);

module.exports = {
  getNotificationsController,

  markAsReadController,

  markAllAsReadController,

  deleteNotificationController,

  deleteAllNotificationsController,
};

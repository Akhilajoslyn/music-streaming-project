const Notification = require("../models/Notification");

const ApiError = require("../utils/ApiError");

/*
====================================
Create Notification
====================================
*/

const createNotification = async (
  title,

  message,

  type,
) => {
  return await Notification.create({
    title,

    message,

    type,
  });
};

/*
====================================
Get All Notifications
====================================
*/

const getNotifications = async () => {
  return await Notification.find()

    .sort({
      createdAt: -1,
    });
};

/*
====================================
Mark Notification As Read
====================================
*/

const markAsRead = async (notificationId) => {
  const notification = await Notification.findById(notificationId);

  if (!notification) {
    throw new ApiError(
      404,

      "Notification Not Found",
    );
  }

  notification.isRead = true;

  await notification.save();

  return notification;
};

/*
====================================
Mark All Notifications As Read
====================================
*/

const markAllAsRead = async () => {
  await Notification.updateMany(
    {
      isRead: false,
    },

    {
      isRead: true,
    },
  );

  return {
    message: "All Notifications Marked As Read",
  };
};

/*
====================================
Delete Notification
====================================
*/

const deleteNotification = async (notificationId) => {
  const notification = await Notification.findByIdAndDelete(notificationId);

  if (!notification) {
    throw new ApiError(
      404,

      "Notification Not Found",
    );
  }

  return {
    message: "Notification Deleted Successfully",
  };
};

/*
====================================
Delete All Notifications
====================================
*/

const deleteAllNotifications = async () => {
  await Notification.deleteMany({});

  return {
    message: "All Notifications Deleted Successfully",
  };
};

module.exports = {
  createNotification,

  getNotifications,

  markAsRead,

  markAllAsRead,

  deleteNotification,

  deleteAllNotifications,
};

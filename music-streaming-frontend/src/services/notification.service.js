import api from "./api";

/*
====================================
Get Notifications
====================================
*/

export const getNotifications = () => {
  return api.get("/notifications");
};

/*
====================================
Mark As Read
====================================
*/

export const markAsRead = (notificationId) => {
  return api.patch(`/notifications/${notificationId}/read`);
};

/*
====================================
Mark All As Read
====================================
*/

export const markAllAsRead = () => {
  return api.patch("/notifications/read-all");
};

/*
====================================
Delete Notification
====================================
*/

export const deleteNotification = (notificationId) => {
  return api.delete(`/notifications/${notificationId}`);
};

/*
====================================
Delete All Notification
====================================
*/
export const deleteAllNotifications = () => {
  return api.delete("/notifications");
};

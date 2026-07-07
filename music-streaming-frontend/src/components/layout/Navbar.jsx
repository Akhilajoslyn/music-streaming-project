import { useState, useEffect } from "react";

import {
  FaBars,
  FaBell,
  FaChevronDown,
  FaSignOutAlt,
  FaShieldAlt,
  FaCheck,
  FaTrash,
} from "react-icons/fa";

import { useDispatch, useSelector } from "react-redux";

import { useNavigate } from "react-router-dom";

import useAuth from "../../hooks/useAuth";

import timeAgo from "../../utils/timeAgo";

import {
  getNotificationsThunk,
  markAsReadThunk,
  markAllAsReadThunk,
  deleteNotificationThunk,
  deleteAllNotificationsThunk,
} from "../../redux/thunks/notificationThunk";

function Navbar({ setSidebarOpen }) {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const { logout } = useAuth();

  /*
    ====================================
    Auth
    ====================================
    */

  const { user } = useSelector((state) => state.auth);

  /*
    ====================================
    Notifications
    ====================================
    */

  const {
    notifications,

    unreadCount,
  } = useSelector((state) => state.notifications);

  /*
    ====================================
    Local State
    ====================================
    */

  const [open, setOpen] = useState(false);

  const [notificationOpen, setNotificationOpen] = useState(false);

  /*
    ====================================
    Load Notifications
    ====================================
    */

  useEffect(() => {
    if (user) {
      dispatch(getNotificationsThunk());
    }
  }, [dispatch, user]);

  /*
    ====================================
    Mark One Notification Read
    ====================================
    */

  const handleNotificationClick = async (notification) => {
    if (!notification.isRead) {
      await dispatch(markAsReadThunk(notification._id));
    }
  };

  /*
    ====================================
    Mark All Read
    ====================================
    */

  const handleMarkAllRead = async () => {
    await dispatch(markAllAsReadThunk());
  };

  /*
====================================
Delete Notification
====================================
*/

  const handleDeleteNotification = async (
    e,

    notificationId,
  ) => {
    e.stopPropagation();

    await dispatch(deleteNotificationThunk(notificationId));
  };

  /*
====================================
Delete All Notifications
====================================
*/

  const handleDeleteAll = async () => {
    if (window.confirm("Delete all notifications?")) {
      await dispatch(deleteAllNotificationsThunk());
    }
  };

  return (
    <header className="h-20 bg-zinc-900 border-b border-zinc-800 px-4 md:px-8 flex items-center justify-between">
      {/* Left */}

      <div className="flex items-center gap-4">
        <button
          className="lg:hidden text-white"
          onClick={() => setSidebarOpen(true)}
        >
          <FaBars size={22} />
        </button>

        <div>
          <p className="text-sm text-gray-400">
            {(() => {
              const hour = new Date().getHours();

              if (hour >= 5 && hour < 12) return "Good Morning ☀️";

              if (hour >= 12 && hour < 17) return "Good Afternoon 🌤️";

              if (hour >= 17 && hour < 21) return "Good Evening 🌇";

              return "Good Night 🌙";
            })()}
          </p>

          <h1 className="hidden md:block text-2xl font-bold text-white">
            Welcome,
            <span className="text-green-500"> {user?.name}</span>
          </h1>
        </div>
      </div>

      {/* Right */}

      <div className="flex items-center gap-5 relative">
        {/* Notification */}

        <button
          onClick={() => setNotificationOpen(!notificationOpen)}
          className="
                    relative
                    text-xl
                    text-gray-300
                    hover:text-white
                    transition
                "
        >
          <FaBell />

          {unreadCount > 0 && (
            <span
              className="
                                absolute
                                -top-2
                                -right-2
                                w-5
                                h-5
                                rounded-full
                                bg-red-500
                                text-white
                                text-[11px]
                                flex
                                items-center
                                justify-center
                                font-bold
                            "
            >
              {unreadCount}
            </span>
          )}
        </button>

        {/* Admin Button */}

        {user?.role === "ADMIN" && (
          <button
            onClick={() => navigate("/admin")}
            className="
                            hidden
                            lg:flex
                            items-center
                            gap-2
                            bg-green-500
                            hover:bg-green-400
                            text-black
                            font-semibold
                            px-4
                            py-2
                            rounded-full
                            transition
                        "
          >
            <FaShieldAlt />
            Admin Panel
          </button>
        )}

        {/* Profile */}

        <button
          onClick={() => setOpen(!open)}
          className="
                    flex
                    items-center
                    gap-3
                "
        >
          <img
            src={
              user?.profileImage ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(
                user?.name || "User",
              )}&background=22c55e&color=ffffff`
            }
            alt={user?.name}
            className="
                        w-11
                        h-11
                        rounded-full
                        object-cover
                        border-2
                        border-green-500
                    "
          />

          <div className="hidden md:block text-left">
            <p className="text-white font-semibold">{user?.name}</p>
          </div>

          <FaChevronDown
            className={`
                        text-gray-400
                        transition-transform
                        duration-300
                        ${open ? "rotate-180" : ""}
                    `}
          />
        </button>

        {/* ====================================
                Notification Dropdown
            ==================================== */}

        {notificationOpen && (
          <div
            className="
                            absolute
                            right-20
                            top-16
                            w-[380px]
                            bg-zinc-900
                            border
                            border-zinc-700
                            rounded-2xl
                            shadow-2xl
                            overflow-hidden
                            z-50
                        "
          >
            {/* Header */}

            <div
              className="
                                flex
                                items-center
                                justify-between
                                px-5
                                py-4
                                border-b
                                border-zinc-800
                            "
            >
              <div
                className="
        flex
        items-center
        justify-between
        w-full
    "
              >
                <h2
                  className="
            text-lg
            font-semibold
            text-white
        "
                >
                  Notifications
                </h2>

                <div
                  className="
            flex
            gap-4
        "
                >
                  {unreadCount > 0 && (
                    <button
                      onClick={handleMarkAllRead}
                      className="
                        text-green-500
                        text-sm
                        hover:text-green-400
                    "
                    >
                      <FaCheck />
                    </button>
                  )}

                  {notifications.length > 0 && (
                    <button
                      onClick={handleDeleteAll}
                      className="
                        text-red-500
                        text-sm
                        hover:text-red-400
                    "
                    >
                      <FaTrash />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Notification List */}

            <div
              className="
                                max-h-[420px]
                                overflow-y-auto
                            "
            >
              {notifications.length === 0 ? (
                <div
                  className="
                                            py-12
                                            text-center
                                            text-gray-400
                                        "
                >
                  No Notifications
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification._id}
                    onClick={() => handleNotificationClick(notification)}
                    className={`
                                                    px-5
                                                    py-4
                                                    border-b
                                                    border-zinc-800
                                                    cursor-pointer
                                                    transition
                                                    hover:bg-zinc-800
                                                    ${
                                                      !notification.isRead
                                                        ? "bg-zinc-800/60"
                                                        : ""
                                                    }
                                                `}
                  >
                    <div
                      className="
                                                        flex
                                                        justify-between
                                                        items-start
                                                    "
                    >
                      <div>
                        <h3
                          className="
                                                                text-white
                                                                font-semibold
                                                            "
                        >
                          {notification.title}
                        </h3>

                        <p
                          className="
                                                                text-gray-400
                                                                text-sm
                                                                mt-1
                                                            "
                        >
                          {notification.message}
                        </p>

                        <p
                          className="
                                                                text-xs
                                                                text-gray-500
                                                                mt-2
                                                            "
                        >
                          {timeAgo(notification.createdAt)}
                        </p>
                      </div>

                      <div
                        className="
            flex
            items-center
            gap-3
        "
                      >
                        {!notification.isRead && (
                          <div
                            className="
                                                                    w-3
                                                                    h-3
                                                                    rounded-full
                                                                    bg-green-500
                                                                    
                                                                "
                          />
                        )}

                        <button
                          onClick={(e) =>
                            handleDeleteNotification(
                              e,

                              notification._id,
                            )
                          }
                          className="
                text-red-500
                hover:text-red-400
            "
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ====================================
                Profile Dropdown
            ==================================== */}

        {open && (
          <div
            className="
                            absolute
                            right-0
                            top-16
                            w-64
                            bg-zinc-900
                            rounded-2xl
                            border
                            border-zinc-700
                            shadow-2xl
                            overflow-hidden
                            z-50
                        "
          >
            <div
              className="
                                px-5
                                py-5
                                border-b
                                border-zinc-800
                                flex
                                items-center
                                gap-4
                            "
            >
              <img
                src={
                  user?.profileImage ||
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(
                    user?.name || "User",
                  )}&background=22c55e&color=ffffff`
                }
                alt={user?.name}
                className="
                                    w-14
                                    h-14
                                    rounded-full
                                    object-cover
                                    border-2
                                    border-green-500
                                "
              />

              <div>
                <p
                  className="
                                        text-white
                                        font-semibold
                                    "
                >
                  {user?.name}
                </p>

                <p
                  className="
                                        text-sm
                                        text-gray-400
                                    "
                >
                  {user?.email}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                navigate("/profile");

                setOpen(false);
              }}
              className="
                                w-full
                                text-left
                                px-5
                                py-4
                                text-white
                                hover:bg-zinc-800
                                transition
                            "
            >
              My Profile
            </button>

            <button
              onClick={logout}
              className="
                                w-full
                                flex
                                items-center
                                gap-3
                                px-5
                                py-4
                                text-red-400
                                hover:bg-zinc-800
                                transition
                            "
            >
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;

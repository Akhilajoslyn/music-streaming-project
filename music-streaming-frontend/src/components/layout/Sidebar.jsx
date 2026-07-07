import {
  FaHome,
  FaSearch,
  FaHeart,
  FaHistory,
  FaMusic,
  FaUser,
  FaTimes,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

import Logo from "../common/Logo";

const menus = [
  {
    name: "Home",
    path: "/",
    icon: <FaHome />,
  },

  {
    name: "Search",
    path: "/search",
    icon: <FaSearch />,
  },

  {
    name: "Playlist",
    path: "/playlist",
    icon: <FaMusic />,
  },

  {
    name: "Favorites",
    path: "/favorites",
    icon: <FaHeart />,
  },

  {
    name: "History",
    path: "/history",
    icon: <FaHistory />,
  },

  {
    name: "Profile",
    path: "/profile",
    icon: <FaUser />,
  },
];

function Sidebar({
  sidebarOpen,

  setSidebarOpen,
}) {
  return (
    <>
      {/* Mobile Overlay */}

      {sidebarOpen && (
        <div
          className="
                            fixed
                            inset-0
                            bg-black/60
                            z-40
                            lg:hidden
                        "
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}

      <aside
        className={`

                    fixed
                    top-0
                    left-0
                    h-full
                    w-72
                    bg-zinc-900
                    border-r
                    border-zinc-800
                    z-50
                    transform
                    transition-transform
                    duration-300

                    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}

                    lg:translate-x-0
                    lg:static
                    lg:flex
                    lg:flex-col
                    lg:flex-shrink-0

                `}
      >
        {/* Header */}

        <div className="flex items-center justify-between p-6">
          <Logo />

          <button
            className="lg:hidden text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <FaTimes size={22} />
          </button>
        </div>

        {/* Menu */}

        <nav className="flex-1 px-4">
          {menus.map((menu) => (
            <NavLink
              key={menu.name}
              to={menu.path}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `

                                        flex

                                        items-center

                                        gap-4

                                        px-4

                                        py-3

                                        rounded-xl

                                        mb-2

                                        transition-all

                                        duration-200

                                        ${
                                          isActive
                                            ? "bg-green-600 text-white"
                                            : "text-gray-400 hover:bg-zinc-800 hover:text-white"
                                        }

                                    `
              }
            >
              <span className="text-lg">{menu.icon}</span>

              {menu.name}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;

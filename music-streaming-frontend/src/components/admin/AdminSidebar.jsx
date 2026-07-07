import {
  FaChartPie,
  FaMusic,
  FaUserFriends,
  FaCompactDisc,
  FaTags,
  FaUsers,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

const menus = [
  {
    name: "Dashboard",
    icon: <FaChartPie />,
    path: "/admin",
  },

  {
    name: "Songs",
    icon: <FaMusic />,
    path: "/admin/songs",
  },

  {
    name: "Artists",
    icon: <FaUserFriends />,
    path: "/admin/artists",
  },

  {
    name: "Albums",
    icon: <FaCompactDisc />,
    path: "/admin/albums",
  },

  {
    name: "Genres",
    icon: <FaTags />,
    path: "/admin/genres",
  },

  {
    name: "Users",
    icon: <FaUsers />,
    path: "/admin/users",
  },
];

function AdminSidebar() {
  return (
    <aside className="w-72 bg-black border-r border-zinc-800">
      <div className="p-8">
        <h1 className="text-2xl font-bold text-green-500">Admin Panel</h1>
      </div>

      <nav className="px-4">
        {menus.map((menu) => (
          <NavLink
            key={menu.name}
            to={menu.path}
            end={menu.path === "/admin"}
            className={({ isActive }) =>
              `

                                flex

                                items-center

                                gap-4

                                px-5

                                py-4

                                rounded-xl

                                mb-2

                                transition

                                ${
                                  isActive
                                    ? "bg-green-600 text-white"
                                    : "text-gray-400 hover:bg-zinc-900 hover:text-white"
                                }

                                `
            }
          >
            {menu.icon}

            {menu.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default AdminSidebar;

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaMusic } from "react-icons/fa";

function AdminNavbar() {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  return (
    <header
      className="
                h-20
                border-b
                border-zinc-800
                bg-zinc-900
                flex
                items-center
                justify-between
                px-8
            "
    >
      <h2 className="text-2xl font-bold text-white">Music Streaming Admin</h2>

      <button
        onClick={() => navigate("/")}
        className="
        flex
        items-center
        gap-2
        bg-green-500
        hover:bg-green-600
        text-black
        font-semibold
        px-5
        py-2
        rounded-xl
        transition
    "
      >
        <FaMusic />
        Open Music App
      </button>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-white font-semibold">{user?.name}</p>

          <p className="text-gray-400 text-sm">ADMIN</p>
        </div>
      </div>
    </header>
  );
}

export default AdminNavbar;

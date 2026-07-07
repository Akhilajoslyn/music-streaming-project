import { Outlet } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import MusicPlayer from "../components/layout/MusicPlayer";

function UserLayout() {
  return (
    <div className="flex h-screen bg-neutral-950 text-white">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>

      <MusicPlayer />
    </div>
  );
}

export default UserLayout;

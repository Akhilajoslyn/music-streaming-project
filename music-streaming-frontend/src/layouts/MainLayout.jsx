import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import Player from "../components/layout/Player";

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen overflow-hidden bg-black">
      <div className="flex h-full">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <div className="flex flex-col flex-1 min-w-0">
          <Navbar setSidebarOpen={setSidebarOpen} />

          <main
            className="
        flex-1
        overflow-y-scroll
        bg-zinc-950
        p-4
        md:p-6
        pb-48
    "
          >
            <Outlet />
          </main>
        </div>
      </div>

      <Player />
    </div>
  );
}

export default MainLayout;

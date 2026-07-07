import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div
      className="
        min-h-screen
        flex
        justify-center
        items-center
        bg-gradient-to-br
        from-zinc-950
        via-black
        to-zinc-900
        relative
        overflow-hidden
    "
    >
      <Outlet />
    </div>
  );
}

export default AuthLayout;

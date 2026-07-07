import { Navigate, Outlet } from "react-router-dom";

import { useSelector } from "react-redux";

function ProtectedRoute() {
  const {
    authLoading,

    isAuthenticated,
  } = useSelector((state) => state.auth);

  if (authLoading) {
    return (
      <div
        className="
                min-h-screen
                flex
                items-center
                justify-center
                bg-[#121212]
                text-white
            "
      >
        <div className="text-center">
          <div
            className="
                            w-12
                            h-12
                            border-4
                            border-green-500
                            border-t-transparent
                            rounded-full
                            animate-spin
                            mx-auto
                        "
          />

          <p className="mt-5 text-gray-400">Checking session...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;

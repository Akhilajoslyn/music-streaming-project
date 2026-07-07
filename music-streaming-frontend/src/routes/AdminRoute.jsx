import { Navigate, Outlet } from "react-router-dom";

import { useSelector } from "react-redux";

function AdminRoute() {
  const {
    loading,

    user,
  } = useSelector((state) => state.auth);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black text-white">
        Loading...
      </div>
    );
  }

  if (!user || user.role !== "ADMIN") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default AdminRoute;

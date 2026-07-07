import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import { logoutThunk } from "../redux/thunks/authThunk";

function useAuth() {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const logout = async () => {
    const result = await dispatch(logoutThunk());

    if (logoutThunk.fulfilled.match(result)) {
      toast.success("Logout Successful");

      navigate("/login", {
        replace: true,
      });
    } else {
      toast.error(result.payload || "Logout Failed");
    }
  };

  return {
    logout,
  };
}

export default useAuth;

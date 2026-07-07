import { GoogleLogin } from "@react-oauth/google";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect, useState, memo } from "react";
import toast from "react-hot-toast";

import { googleLoginThunk } from "../../redux/thunks/authThunk";

function GoogleButton() {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSuccess = async (credentialResponse) => {
    const result = await dispatch(
      googleLoginThunk(credentialResponse.credential),
    );

    if (googleLoginThunk.fulfilled.match(result)) {
      toast.success("Google Login Successful");

      navigate("/");
    } else {
      toast.error(result.payload || "Google Login Failed");
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="flex justify-center">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => toast.error("Google Login Failed")}
        theme="filled_black"
        size="large"
        shape="pill"
        width="330"
      />
    </div>
  );
}

export default memo(GoogleButton);

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes/AppRoutes";

import { getCurrentUserThunk } from "./redux/thunks/authThunk";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCurrentUserThunk());
  }, [dispatch]);

  return (
    <>
      <Toaster position="top-right" />

      <AppRoutes />
    </>
  );
}

export default App;

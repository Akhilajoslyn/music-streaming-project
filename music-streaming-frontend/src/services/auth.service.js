import api from "./api";

export const loginUser = (data) => {
  return api.post(
    "/auth/login",

    data,
  );
};

export const registerUser = (data) => {
  return api.post(
    "/auth/register",

    data,
  );
};

export const forgotPassword = (data) => {
  return api.post(
    "/auth/forgot-password",

    data,
  );
};

export const resetPassword = (
  token,

  data,
) => {
  return api.post(
    `/auth/reset-password/${token}`,

    data,
  );
};

export const logoutUser = () => {
  return api.post("/auth/logout");
};

export const getCurrentUser = () => {
  return api.get("/auth/me");
};

export const refreshToken = () => {
  return api.post("/auth/refresh-token");
};

export const googleLogin = (token) => {
  return api.post(
    "/auth/google-login",

    {
      token,
    },
  );
};

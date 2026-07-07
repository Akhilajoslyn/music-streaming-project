import api from "./api";

/*
====================================
Get Dashboard Statistics
====================================
*/

export const getDashboardStats = () => {
  return api.get("/dashboard");
};

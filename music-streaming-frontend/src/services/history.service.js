import api from "./api";

/*
====================================
Add To History
====================================
*/

export const addToHistory = (songId) => {
  return api.post(`/history/${songId}`);
};

/*
====================================
Get History
====================================
*/

export const getHistory = (params) => {
  return api.get(
    "/history",

    {
      params,
    },
  );
};

/*
====================================
Clear History
====================================
*/

export const clearHistory = () => {
  return api.delete("/history");
};

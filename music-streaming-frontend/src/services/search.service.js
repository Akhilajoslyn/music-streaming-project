import api from "./api";

/*
====================================
Global Search
====================================
*/

export const globalSearch = (query) => {
  return api.get(
    "/search",

    {
      params: {
        q: query,
      },
    },
  );
};

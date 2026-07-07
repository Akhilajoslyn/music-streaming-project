import api from "./api";

/*
====================================
Get Genres
====================================
*/

export const getGenres = () => {
  return api.get("/genres");
};

/*
====================================
Create Genre
====================================
*/

export const createGenre = (data) => {
  return api.post(
    "/genres",

    data,
  );
};

/*
====================================
Update Genre
====================================
*/

export const updateGenre = (
  genreId,

  data,
) => {
  return api.put(
    `/genres/${genreId}`,

    data,
  );
};

/*
====================================
Delete Genre
====================================
*/

export const deleteGenre = (genreId) => {
  return api.delete(`/genres/${genreId}`);
};

/*
====================================
Search Genre
====================================
*/

export const searchGenres = (query) => {
  return api.get(
    "/genres/search",

    {
      params: {
        q: query,
      },
    },
  );
};

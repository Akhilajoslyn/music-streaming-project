import api from "./api";

/*
====================================
Get All Albums
====================================
*/

export const getAlbums = (params) => {
  return api.get(
    "/albums",

    {
      params,
    },
  );
};

/*
====================================
Get Album By ID
====================================
*/

export const getAlbumById = (albumId) => {
  return api.get(`/albums/${albumId}`);
};

/*
====================================
Create Album
====================================
*/

export const createAlbum = (data) => {
  return api.post(
    "/albums",

    data,

    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );
};

/*
====================================
Update Album
====================================
*/

export const updateAlbum = (albumId, data) => {
  return api.put(
    `/albums/${albumId}`,

    data,

    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );
};

/*
====================================
Delete Album
====================================
*/

export const deleteAlbum = (albumId) => {
  return api.delete(`/albums/${albumId}`);
};

/*
====================================
Search Albums
====================================
*/

export const searchAlbums = (query) => {
  return api.get(
    "/albums/search",

    {
      params: {
        q: query,
      },
    },
  );
};

import api from "./api";

/*
====================================
Get Artists
====================================
*/

export const getArtists = () => {
  return api.get("/artists");
};

/*
====================================
Create Artist
====================================
*/

export const createArtist = (data) => {
  return api.post(
    "/artists",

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
Update Artist
====================================
*/

export const updateArtist = (artistId, data) => {
  return api.put(
    `/artists/${artistId}`,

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
Delete Artist
====================================
*/

export const deleteArtist = (artistId) => {
  return api.delete(`/artists/${artistId}`);
};

/*
====================================
Search Artists
====================================
*/

export const searchArtists = (query) => {
  return api.get(
    "/artists/search",

    {
      params: {
        q: query,
      },
    },
  );
};

/*
====================================
Get Artist Details
====================================
*/

export const getArtistById = (artistId) => {
  return api.get(`/artists/${artistId}`);
};

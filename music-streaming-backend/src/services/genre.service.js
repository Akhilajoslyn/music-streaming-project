const Genre = require("../models/Genre");

const ApiError = require("../utils/ApiError");

/*
====================================
Create Genre
====================================
*/
const createGenre = async (genreData) => {
  const existingGenre = await Genre.findOne({
    name: genreData.name,
  });

  if (existingGenre) {
    throw new ApiError(409, "Genre already exists");
  }

  return await Genre.create(genreData);
};

/*
====================================
Get All Genres
(Pagination + Sorting + Search)
====================================
*/
const getGenres = async ({ page, limit, sort, search }) => {
  const filter = {};

  if (search) {
    filter.name = {
      $regex: search,
      $options: "i",
    };
  }

  let sortOption = {};

  switch (sort) {
    case "name":
      sortOption = {
        name: 1,
      };
      break;

    case "createdAt":
    default:
      sortOption = {
        createdAt: -1,
      };
  }

  const totalGenres = await Genre.countDocuments(filter);

  const genres = await Genre.find(filter)

    .select("-__v")

    .sort(sortOption)

    .skip((page - 1) * limit)

    .limit(limit);

  return {
    genres,

    pagination: {
      currentPage: page,

      limit,

      totalGenres,

      totalPages: Math.ceil(totalGenres / limit),
    },
  };
};

/*
====================================
Get Genre By ID
====================================
*/
const getGenreById = async (genreId) => {
  const genre = await Genre.findById(genreId);

  if (!genre) {
    throw new ApiError(404, "Genre Not Found");
  }

  return genre;
};

/*
====================================
Update Genre
====================================
*/
const updateGenre = async (genreId, updateData) => {
  const genre = await Genre.findByIdAndUpdate(genreId, updateData, {
    new: true,
  });

  if (!genre) {
    throw new ApiError(404, "Genre Not Found");
  }

  return genre;
};

/*
====================================
Delete Genre
====================================
*/
const deleteGenre = async (genreId) => {
  const genre = await Genre.findByIdAndDelete(genreId);

  if (!genre) {
    throw new ApiError(404, "Genre Not Found");
  }

  return {
    message: "Genre Deleted Successfully",
  };
};

/*
====================================
Search Genre
====================================
*/

const searchGenres = async (searchTerm) => {
  return await Genre.find({
    name: {
      $regex: searchTerm,

      $options: "i",
    },
  }).select("-__v");
};

module.exports = {
  createGenre,
  getGenres,
  getGenreById,
  searchGenres,
  updateGenre,
  deleteGenre,
};

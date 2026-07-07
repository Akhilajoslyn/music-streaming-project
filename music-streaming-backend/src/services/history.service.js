const History = require("../models/History");

/*
====================================
Add To History
====================================
*/

const addToHistory = async (userId, songId) => {
  const existingHistory = await History.findOne({
    user: userId,

    song: songId,
  });

  if (existingHistory) {
    existingHistory.playedAt = new Date();

    await existingHistory.save();

    return existingHistory;
  }

  return await History.create({
    user: userId,

    song: songId,
  });
};

/*
====================================
Get User History
(Pagination + Sorting)
====================================
*/

const getHistory = async (userId, { page, limit, sort }) => {
  let sortOption = {};

  switch (sort) {
    case "oldest":
      sortOption = {
        playedAt: 1,
      };

      break;

    case "latest":

    default:
      sortOption = {
        playedAt: -1,
      };
  }

  const totalHistory = await History.countDocuments({
    user: userId,
  });

  const history = await History.find({
    user: userId,
  })

    .select("-__v")

    .populate({
      path: "song",

      select: "title coverImage duration plays",

      populate: [
        {
          path: "artist",

          select: "name image",
        },

        {
          path: "album",

          select: "title coverImage",
        },

        {
          path: "genre",

          select: "name",
        },
      ],
    })

    .sort(sortOption)

    .skip((page - 1) * limit)

    .limit(limit);

  return {
    history,

    pagination: {
      currentPage: page,

      limit,

      totalHistory,

      totalPages: Math.ceil(totalHistory / limit),
    },
  };
};

/*
====================================
Clear History
====================================
*/

const clearHistory = async (userId) => {
  await History.deleteMany({
    user: userId,
  });

  return {
    message: "History Cleared Successfully",
  };
};

module.exports = {
  addToHistory,

  getHistory,

  clearHistory,
};

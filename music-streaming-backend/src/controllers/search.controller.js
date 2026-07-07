const asyncHandler = require("../utils/asyncHandler");

const ApiResponse = require("../utils/ApiResponse");

const { globalSearch } = require("../services/search.service");

/*
====================================
Global Search
====================================
*/

const globalSearchController = asyncHandler(
  async (
    req,

    res,
  ) => {
    const result = await globalSearch(req.query.q || "");

    return res.status(200).json(
      new ApiResponse(
        200,

        result,

        "Search Results Fetched Successfully",
      ),
    );
  },
);

module.exports = {
  globalSearchController,
};

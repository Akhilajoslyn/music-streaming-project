const jwt = require("jsonwebtoken");

const User = require("../models/User");

const ApiError = require("../utils/ApiError");

const authMiddleware = async (req, res, next) => {
  try {
    let token = null;

    /*
            ==========================
            1. Read Access Token
            ==========================
            */

            

    if (req.cookies && req.cookies.accessToken) {
      token = req.cookies.accessToken;
    } else if (

    /*
            ==========================
            2. Support Bearer Token
            (Postman Testing)
            ==========================
            */
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    /*
            ==========================
            No Token
            ==========================
            */

    if (!token) {
      return next(
        new ApiError(
          401,

          "Access Token Required",
        ),
      );
    }

    /*
            ==========================
            Verify JWT
            ==========================
            */

    const decoded = jwt.verify(
      token,

      process.env.JWT_SECRET,
    );

    /*
            ==========================
            Find User
            ==========================
            */

    const user = await User.findById(decoded.userId).select(
      "-password -refreshToken",
    );

    if (!user) {
      return next(
        new ApiError(
          401,

          "User Not Found",
        ),
      );
    }

    req.user = user;

    next();
  } catch (error) {
    return next(
      new ApiError(
        401,

        "Invalid or Expired Access Token",
      ),
    );
  }
};

module.exports = authMiddleware;

const mongoSanitize = require("express-mongo-sanitize");

/*
====================================
Mongo Sanitize Middleware
====================================
*/

const mongoSanitizeMiddleware = (req, res, next) => {
  /*
    ====================================
    Sanitize Request Body
    ====================================
    */

  if (req.body) {
    mongoSanitize.sanitize(req.body);
  }

  /*
    ====================================
    Sanitize Request Params
    ====================================
    */

  if (req.params) {
    mongoSanitize.sanitize(req.params);
  }

  /*
    ====================================
    Sanitize Query
    (Express 5 Compatible)
    ====================================
    */

  if (req.query) {
    const sanitizedQuery = {
      ...req.query,
    };

    mongoSanitize.sanitize(sanitizedQuery);

    req.sanitizedQuery = sanitizedQuery;
  }

  next();
};

module.exports = mongoSanitizeMiddleware;

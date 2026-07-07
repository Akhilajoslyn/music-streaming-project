const Joi = require("joi");

/*
====================================
Update Profile
====================================
*/

const updateProfileSchema = Joi.object({
  name: Joi.string()

    .trim()

    .min(3)

    .max(50)

    .required()

    .messages({
      "string.empty": "Name is Required",

      "string.min": "Name must be at least 3 characters",

      "string.max": "Name cannot exceed 50 characters",
    }),
});

module.exports = {
  updateProfileSchema,
};

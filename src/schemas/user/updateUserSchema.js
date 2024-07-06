const Joi = require('joi');

// Schema for user signup
const updateUserSchema = Joi.object({
  firstName: Joi.string().min(1).optional(),
  lastName: Joi.string().min(1).optional(),
  phone: Joi.string().min(10).max(15).optional(),
});

module.exports = updateUserSchema

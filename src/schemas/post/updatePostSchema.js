const Joi = require('joi')

const updatePostSchema = Joi.object({
  title: Joi.string().optional(),
  description: Joi.string().optional(),
  category: Joi.string().optional()
});

module.exports = updatePostSchema
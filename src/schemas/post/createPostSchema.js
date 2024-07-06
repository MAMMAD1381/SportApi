const Joi = require('joi')

const createPostSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  category: Joi.string().required(),
});

module.exports = createPostSchema
const Joi = require('joi')

const createPostSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  category: Joi.string().valid('Football', 'Basketball', 'Tennis', 'Cricket', 'Baseball', 'Others').required(),
  author: Joi.string().required()  // Assuming 'author' is a string (e.g., ObjectId)
});

module.exports = createPostSchema
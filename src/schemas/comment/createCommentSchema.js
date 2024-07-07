const Joi = require('joi')

const createCommentSchema = Joi.object({
  postId: Joi.string().required(),
  body: Joi.string().required(),
});

module.exports = createCommentSchema
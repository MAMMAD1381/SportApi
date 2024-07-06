const Joi = require('joi');

// Schema for user signup
const signupSchema = Joi.object({
    username: Joi.string().alphanum().min(3).max(30).required(),
    firstName: Joi.string().min(1).required(),
    lastName: Joi.string().min(1).required(),
    email: Joi.string().email().required(),
    phone: Joi.string().min(10).max(15).required(),
    password: Joi.string().min(6).required() // Assuming password is required during signup
});


module.exports = signupSchema

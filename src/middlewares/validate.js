const validate = (schema) => {
  return (req, res, next) => {
      const { error } = schema.validate(req.body, { abortEarly: false }); // Prevent Joi from stopping at the first error
      if (error) {
          const errorMessages = error.details.map(detail => detail.message);
          return res.status(400).json({ messages: errorMessages });
      }
      next();
  };
};

module.exports = validate;

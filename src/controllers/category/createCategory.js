// utils
const CustomError = require('../../utils/CustomError')

// models
const Category = require('../../models/Category')

const createCategory = async (req, res, next) => {
  const {name} = req.body
  try {
    let category = new Category({name})

    category = await category.save()

    res.status(201).json({ message: 'category created successfully', category })
  } catch (error) {
    return next(new CustomError('category creation failed', 500, error.message))
  }
}

module.exports = createCategory

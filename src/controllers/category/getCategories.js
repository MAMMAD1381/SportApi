// utils
const CustomError = require('../../utils/CustomError')

// models
const Category = require('../../models/Category')

const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find()
    
    res.status(200).json({ message: "fetching categories successfully", categories })
  } catch (error) {
    return next(new CustomError("fetching categories failed", 500, error.message))
  }
}

module.exports = getCategories

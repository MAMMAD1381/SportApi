// utils
const CustomError = require('../../utils/CustomError')

// models
const Post = require('../../models/Post')

const getAllPosts = async (req, res, next) => {
  try {
    const posts = await Post.find()
    res.status(200).json({ message: "fetching all posts successfully", posts })
  } catch (error) {
    return next(new CustomError("fetching all posts failed", 500, error.message))
  }
}

module.exports = getAllPosts

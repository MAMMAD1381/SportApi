// utils
const CustomError = require('../../utils/CustomError')

// models
const Post = require('../../models/Post')

const getPendingPosts = async (req, res, next) => {
  try {
    const posts = await Post.find({isApproved: 'pending'})
    
    res.status(200).json({ message: "fetching posts successfully", posts })
  } catch (error) {
    return next(new CustomError("fetching posts failed", 500, error.message))
  }
}

module.exports = getPendingPosts

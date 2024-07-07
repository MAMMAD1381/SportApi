// utils
const CustomError = require('../../utils/CustomError')

// models
const Post = require('../../models/Post')
const { isAccepted, isBlocked } = require('../../utils/accessRights')

const getPost = async (req, res, next) => {
  const {postId} = req.params
  const user = req.user
  try {
    
    const post = await Post.findById(postId)
    if(!post) return next(new CustomError("post not found", 404,))
    
    if(!isAccepted(user, post) || isBlocked(user, post)) return next(new CustomError("this resource is not accessible", 403))
      
    res.status(200).json({ message: "fetching user's posts successfully", post })
  } catch (error) {
    return next(new CustomError("fetching user's posts failed", 500, error.message))
  }
}

module.exports = getPost

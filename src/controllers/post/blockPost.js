// utils
const CustomError = require('../../utils/CustomError')

// models
const Post = require('../../models/Post')

const blockPost = async (req, res, next) => {
  const {postId} = req.params
  try {
    const post = await Post.findByIdAndUpdate(postId, {isBlocked: true}, {new: true, runValidators: true})
    if(!post) return next(new CustomError('post not found', 404))

    res.status(200).json({ message: "post blocked successfully", post })
  } catch (error) {
    return next(new CustomError("blocking post failed", 500, error.message))
  }
}

module.exports = blockPost

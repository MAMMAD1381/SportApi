// utils
const CustomError = require('../../utils/CustomError')

// models
const Post = require('../../models/Post')

const acceptPost = async (req, res, next) => {
  const {postId} = req.params
  try {
    const post = await Post.findByIdAndUpdate(postId, {isApproved: 'accepted'}, {new: true, runValidators: true})
    if(!post) return next(new CustomError('post not found', 404))

    res.status(200).json({ message: "post accepted successfully", post })
  } catch (error) {
    return next(new CustomError("accepting post failed", 500, error.message))
  }
}

module.exports = acceptPost

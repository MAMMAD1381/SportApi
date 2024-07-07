// utils
const CustomError = require('../../utils/CustomError')

// models
const Post = require('../../models/Post')

const likePost = async (req, res, next) => {
  const userId = req.user._id
  const { postId } = req.params
  try {
    
    let post = await Post.findById(postId)
    if(post.likes.includes(userId)) return next(new CustomError("this post has been liked by this user before", 403))

    post.likes.push(userId)
    post = await post.save()

    res.status(201).json({ message: 'post liked successfully', post })
  } catch (error) {
    return next(new CustomError('liking post failed', 500, error.message))
  }
}

module.exports = likePost

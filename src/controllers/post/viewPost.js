// utils
const CustomError = require('../../utils/CustomError')

// models
const Post = require('../../models/Post')

const viewPost = async (req, res, next) => {
  const userId = req.user._id
  const { postId } = req.params
  try {
    
    let post = await Post.findById(postId)

    post.views.push(userId)
    post = await post.save()

    res.status(201).json({ message: 'post viewed successfully', post })
  } catch (error) {
    return next(new CustomError('viewing post failed', 500, error.message))
  }
}

module.exports = viewPost

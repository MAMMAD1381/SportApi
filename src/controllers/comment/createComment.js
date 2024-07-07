// utils
const CustomError = require('../../utils/CustomError')

// models
const Post = require('../../models/Post')
const Comment = require('../../models/Comment')

const createComment = async (req, res, next) => {
  const userId = req.user._id
  const { postId, body } = req.body
  try {

    const post = await Post.findById(postId)
    if(!post) return next(new CustomError('post not found', 404))

    let comment = new Comment({author: userId, body, post: postId})
    comment = await comment.save()

    post.comments.push(comment._id)
    await post.save()

    res.status(201).json({ message: 'comment created successfully', comment })
  } catch (error) {
    return next(new CustomError('comment creation failed', 500, error.message))
  }
}

module.exports = createComment

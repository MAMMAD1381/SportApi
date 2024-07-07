// utils
const CustomError = require('../../utils/CustomError')

// models
const Post = require('../../models/Post')
const Comment = require('../../models/Comment')

const deleteComment = async (req, res, next) => {
  
  const {commentId} = req.params
  try {
    
    let comment = await Comment.findById(commentId)
    if(!comment) return next(new CustomError('comment not found', 404))

    let post = await Post.findById(comment.post)
    post.comments = post.comments.filter(comment => comment.toString() !== commentId)
    await post.save()

    await comment.deleteOne()


    res.status(200).json({ message: "deleting comment successfully" })
  } catch (error) {
    return next(new CustomError("deleting comment failed", 500, error.message))
  }
}

module.exports = deleteComment

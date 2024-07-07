// utils
const CustomError = require('../../utils/CustomError')
const { isAccepted } = require('../../utils/accessRights')

// models
const Comment = require('../../models/Comment')
const Post = require('../../models/Post')

const getPostComments = async (req, res, next) => {
  const {postId} = req.params
  const user = req.user
  try {
    const post = await Post.findById(postId)
    const comments = []
    for(let commentId of post.comments){
      const comment = await Comment.findById(commentId)
      if(isAccepted(user, comment))
        comments.push(comment)
    }
    
    res.status(200).json({ message: "fetching post comments successfully", comments })
  } catch (error) {
    return next(new CustomError("fetching post comments failed", 500, error.message))
  }
}

module.exports = getPostComments


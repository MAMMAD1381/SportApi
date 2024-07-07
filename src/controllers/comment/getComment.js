// utils
const CustomError = require('../../utils/CustomError')
const {isAccepted} = require('../../utils/accessRights')

// models
const Comment = require('../../models/Comment')

const getComment = async (req, res, next) => {
  const user = req.user
  const {commentId} = req.params
  try {
    
    const comment = await Comment.findById(commentId)
    if(!comment) return next(new CustomError("comment not found", 404,))
    
    if(!isAccepted(user, comment)) return next(new CustomError("this resource is not accessible", 403))
    
    res.status(200).json({ message: "fetching comment successfully", comment })
  } catch (error) {
    return next(new CustomError("fetching comment failed", 500, error.message))
  }
}

module.exports = getComment

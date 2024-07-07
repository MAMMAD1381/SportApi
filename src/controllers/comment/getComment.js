// utils
const CustomError = require('../../utils/CustomError')

// models
const Comment = require('../../models/Comment')

const getComment = async (req, res, next) => {
  const {commentId} = req.params
  try {
    
    const comment = await Comment.findById(commentId)
    if(!comment) return next(new CustomError("comment not found", 404,))
    
    res.status(200).json({ message: "fetching comment successfully", comment })
  } catch (error) {
    return next(new CustomError("fetching comment failed", 500, error.message))
  }
}

module.exports = getComment

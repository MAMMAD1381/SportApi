// utils
const CustomError = require('../../utils/CustomError')

// models
const Comment = require('../../models/Comment')

const acceptComment = async (req, res, next) => {
  const {commentId} = req.params
  try {
    const comment = await Comment.findByIdAndUpdate(commentId, {isApproved: 'accepted'}, {new: true, runValidators: true})
    if(!comment) return next(new CustomError('comment not found', 404))

    res.status(200).json({ message: "comment accepted successfully", comment })
  } catch (error) {
    return next(new CustomError("accepting comment failed", 500, error.message))
  }
}

module.exports = acceptComment

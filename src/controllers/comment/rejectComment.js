// utils
const CustomError = require('../../utils/CustomError')

// models
const Comment = require('../../models/Comment')

const rejectComment = async (req, res, next) => {
  const {commentId} = req.params
  try {
    const comment = await Comment.findByIdAndUpdate(commentId, {isApproved: 'rejected'}, {new: true, runValidators: true})
    if(!comment) return next(new CustomError('comment not found', 404))

    res.status(200).json({ message: "comment rejected successfully", comment })
  } catch (error) {
    return next(new CustomError("rejecting comment failed", 500, error.message))
  }
}

module.exports = rejectComment

// utils
const CustomError = require('../../utils/CustomError')

// models
const Comment = require('../../models/Comment')

const getPendingComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({isApproved: 'pending'})
    
    res.status(200).json({ message: "fetching comments successfully", comments })
  } catch (error) {
    return next(new CustomError("fetching comments failed", 500, error.message))
  }
}

module.exports = getPendingComments

// utils
const CustomError = require('../../utils/CustomError')

// models
const User = require('../../models/User')

const blockUser = async (req, res, next) => {
  const {userId} = req.params
  try {
    const user = await User.findByIdAndUpdate(userId, {isBlocked: true}, {new: true, runValidators: true})
    if(!user) return next(new CustomError('user not found', 404))

    res.status(200).json({ message: "user blocked successfully", user })
  } catch (error) {
    return next(new CustomError("blocking user failed", 500, error.message))
  }
}

module.exports = blockUser

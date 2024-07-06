// utils
const CustomError = require('../../utils/CustomError')

// models
const User = require('../../models/User');

const updateUser = async (req, res, next) => {

    const userId = req.user._id
    const { firstName, lastName, email, phone } = req.body;
    try {
        // Find the user by ID and update their information
        let user = await User.findByIdAndUpdate(userId, {firstName, lastName, phone}, { new: true, runValidators: true });
        if (!user) {
            return next(new CustomError('User not found', 404));
        }

        user = user.toObject()
        delete user.password

        res.status(200).json({message: 'user profile updated successfully', user});

    } catch (error) {
        return next(new CustomError('updating profile failed', 500, error.message))
    }
};

module.exports = updateUser;
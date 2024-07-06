// utils
const CustomError = require('../../utils/CustomError')

// models
const User = require('../../models/User');

const getUserProfile = async (req, res, next) => {

    const userId = req.user._id
    try {
        // Find the user by ID and update their information
        let user = await User.findById(userId);
        if (!user) {
            return next(new CustomError('User not found', 404));
        }

        user = user.toObject()
        delete user.password

        res.status(200).json({message: 'user profile fetched successfully', user});

    } catch (error) {
        return next(new CustomError('fetching profile failed', 500, error.message))
    }
};

module.exports = getUserProfile;
// utils
const CustomError = require('../../utils/CustomError')

const logout = async (req, res, next) => {

    try {
   
        res.cookie('token', '', {
            httpOnly: true,
            secure: false,
            maxAge: (process.env.COOKIE_EXPIRE || 30) * 24 * 60 * 60 * 1000,
            sameSite: 'Strict'
        });

        res.status(200).json({message: 'logout successful'});

    } catch (error) {
        return next(new CustomError('logout failed', 500, error.message))
    }
};

module.exports = logout;
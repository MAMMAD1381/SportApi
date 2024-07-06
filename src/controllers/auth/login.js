// utils
const CustomError = require('../../utils/CustomError')
const {generateToken} = require('../../utils/jwt')

// models
const User = require('../../models/User');

const login = async (req, res, next) => {

    const { username, password } = req.body;
    try {
        let user = await User.findOne({ username });
        if (!user) return next(new CustomError(`user not found`, 404))

        const passwordMatches = await user.comparePassword(password)
        if (!passwordMatches) return next(new CustomError(`user not found`, 404))

        user = user.toObject()
        delete user.password
        
        const token = generateToken(user)
        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
            maxAge: (process.env.COOKIE_EXPIRE || 30) * 24 * 60 * 60 * 1000,
            sameSite: 'Strict'
        });

        res.status(200).json({message: 'login successful', user, token});

    } catch (error) {
        return next(new CustomError('login failed', 500, error.message))
    }
};

module.exports = login;
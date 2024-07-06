// utils
const CustomError = require('../../utils/CustomError')
const {generateToken} = require('../../utils/jwt')

// models
const User = require('../../models/User');

const signup = async (req, res, next) => {

    const { username, firstName, lastName, email, phone, password } = req.body;
    try {
        const userExists = await User.findOne({ username });

        if (userExists) 
            return next(new CustomError(`user with this username already exits`, 400))

        let user = new User({ username, firstName, lastName, email, phone, password});
        user = await user.save();

        user = user.toObject()
        delete user.password
        
        const token = generateToken(user)
        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
            maxAge: (process.env.COOKIE_EXPIRE || 30) * 24 * 60 * 60 * 1000,
            sameSite: 'Strict' // Adjust according to your needs ('Strict', 'Lax', 'None')
        });

        res.status(201).json({message: 'user registered successfully', user, token});

    } catch (error) {
        return next(new CustomError('registration failed', 500, error.message))
    }
};

module.exports = signup;
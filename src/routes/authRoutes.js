const express = require('express');
const router = express.Router();

// controllers
const signup = require('../controllers/auth/signup')
const login = require('../controllers/auth/login')
const logout = require('../controllers/auth/logout');

// middlewares
const authenticate = require('../middlewares/authenticate')
const authorize = require('../middlewares/authorize')
const validate = require('../middlewares/validate');

// schemas
const signupSchema = require('../schemas/auth/signupSchema');
const loginSchema = require('../schemas/auth/loginSchema');

router.post('/signup', validate(signupSchema), signup);
router.post('/login', validate(loginSchema), login);
router.post('/logout', authenticate('Bearer'), logout)

module.exports = router;
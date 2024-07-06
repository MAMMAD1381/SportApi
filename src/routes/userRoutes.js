const express = require('express');
const router = express.Router();

// controllers
const updateUser = require('../controllers/user/updateUser')
const getUserProfile = require('../controllers/user/getUserProfile')

// middlewares
const authenticate = require('../middlewares/authenticate')
const validate = require('../middlewares/validate');

// schemas
const updateUserSchema = require('../schemas/user/updateUserSchema')

router.put('/update', authenticate('Bearer'), validate(updateUserSchema), updateUser);
router.get('/profile', authenticate('Bearer'), getUserProfile);

module.exports = router;
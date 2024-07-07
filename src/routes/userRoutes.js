const express = require('express');
const router = express.Router();

// controllers
const updateUser = require('../controllers/user/updateUser')
const getUserProfile = require('../controllers/user/getUserProfile')
const blockUser = require('../controllers/user/blockUser');
const unBlockUser = require('../controllers/user/unBlockPost');

// middlewares
const authenticate = require('../middlewares/authenticate')
const validate = require('../middlewares/validate');
const authorize = require('../middlewares/authorize');

// schemas
const updateUserSchema = require('../schemas/user/updateUserSchema')

router.put('/update', authenticate('Bearer'), validate(updateUserSchema), updateUser);
router.get('/profile', authenticate('Bearer'), getUserProfile);
router.post('/:userId/block', authenticate('Bearer'), authorize(['admin']), blockUser)
router.post('/:userId/unblock', authenticate('Bearer'), authorize(['admin']), unBlockUser)

module.exports = router;
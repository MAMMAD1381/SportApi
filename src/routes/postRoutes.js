const express = require('express');
const router = express.Router();

// controllers
const createPost = require('../controllers/post/createPost')
const updatePost = require('../controllers/post/updatePost')
const deletePost = require('../controllers/post/deletePost')
const getAllPosts = require('../controllers/post/getAllPosts')
const getUserPosts = require('../controllers/post/getUserPosts')
const getPost = require('../controllers/post/getPost')

// middlewares
const authenticate = require('../middlewares/authenticate')
const validate = require('../middlewares/validate');

// schemas
const createPostSchema = require('../schemas/post/createPostSchema');
const updatePostSchema = require('../schemas/post/updatePostSchema');

router.post('/create', authenticate('Bearer'), validate(createPostSchema), createPost);
router.put('/:postId/update', authenticate('Bearer'), validate(updatePostSchema), updatePost);
router.delete('/:postId/delete', authenticate('Bearer'), deletePost);
router.get('/all', authenticate('Bearer'), getAllPosts)
router.get('/:username/all', authenticate('Bearer'), getUserPosts)
router.get('/:postId', authenticate('Bearer'), getPost)


module.exports = router;
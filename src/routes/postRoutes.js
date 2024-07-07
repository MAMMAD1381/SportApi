const express = require('express');
const router = express.Router();

// controllers
const createPost = require('../controllers/post/createPost')
const updatePost = require('../controllers/post/updatePost')
const deletePost = require('../controllers/post/deletePost')
const getAllPosts = require('../controllers/post/getAllPosts')
const getUserPosts = require('../controllers/post/getUserPosts')
const getPost = require('../controllers/post/getPost')
const likePost = require('../controllers/post/likePost')
const viewPost = require('../controllers/post/viewPost')
const acceptPost = require('../controllers/post/acceptPost');
const rejectPost = require('../controllers/post/rejectPost');
const getPendingPosts = require('../controllers/post/getPendingPosts');
const blockPost = require('../controllers/post/blockPost');
const unBlockPost = require('../controllers/post/unBlockPost');

// middlewares
const authenticate = require('../middlewares/authenticate')
const validate = require('../middlewares/validate');
const authorize = require('../middlewares/authorize');

// schemas
const createPostSchema = require('../schemas/post/createPostSchema');
const updatePostSchema = require('../schemas/post/updatePostSchema');

router.post('/create', authenticate('Bearer'), validate(createPostSchema), createPost);
router.put('/:postId/update', authenticate('Bearer'), validate(updatePostSchema), updatePost);
router.delete('/:postId/delete', authenticate('Bearer'), deletePost);
router.get('/all', authenticate('Bearer'), getAllPosts)
router.get('/:username/all', authenticate('Bearer'), getUserPosts)
router.get('/pending', authenticate('Bearer'), authorize(['admin']), getPendingPosts)
router.get('/:postId', authenticate('Bearer'), getPost)
router.post('/:postId/like', authenticate('Bearer'), likePost)
router.post('/:postId/view', authenticate('Bearer'), viewPost)
router.post('/:postId/accept', authenticate('Bearer'), authorize(['admin']), acceptPost)
router.post('/:postId/reject', authenticate('Bearer'), authorize(['admin']), rejectPost)
router.post('/:postId/block', authenticate('Bearer'), authorize(['admin']), blockPost)
router.post('/:postId/unblock', authenticate('Bearer'), authorize(['admin']), unBlockPost)


module.exports = router;
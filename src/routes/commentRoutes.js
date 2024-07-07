const express = require('express');
const router = express.Router();

// controllers
const createComment = require('../controllers/comment/createComment');
const deleteComment = require('../controllers/comment/deleteComment');
const getComment = require('../controllers/comment/getComment');
const getPostComments = require('../controllers/comment/getPostComments');
const getPendingComments = require('../controllers/comment/getPendingComments');
const acceptComment = require('../controllers/comment/acceptComment');
const rejectComment = require('../controllers/comment/rejectComment');

// middlewares
const authenticate = require('../middlewares/authenticate')
const validate = require('../middlewares/validate');
const authorize = require('../middlewares/authorize');

// schemas
const createCommentSchema = require('../schemas/comment/createCommentSchema');

router.post('/create', authenticate('Bearer'), validate(createCommentSchema), createComment);
router.delete('/:commentId/delete', authenticate('Bearer'), authorize(['admin']), deleteComment);
router.get('/:postId/all', authenticate('Bearer'), getPostComments);
router.get('/pending', authenticate('Bearer'), authorize(['admin']), getPendingComments);
router.get('/:commentId', authenticate('Bearer'), getComment);
router.post('/:commentId/accept', authenticate('Bearer'), authorize(['admin']), acceptComment);
router.post('/:commentId/reject', authenticate('Bearer'), authorize(['admin']), rejectComment);



module.exports = router;
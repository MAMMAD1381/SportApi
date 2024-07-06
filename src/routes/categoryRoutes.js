const express = require('express');
const router = express.Router();

// controllers
const createCategory = require('../controllers/category/createCategory')
const getCategories = require('../controllers/category/getCategories')
const deleteCategory = require('../controllers/category/deleteCategory')

// middlewares
const authenticate = require('../middlewares/authenticate')
const validate = require('../middlewares/validate');
const authorize = require('../middlewares/authorize')

// schemas
const createCategorySchema = require('../schemas/Category/createCategorySchema')

router.post('/create', authenticate('Bearer'), authorize(['admin']), validate(createCategorySchema), createCategory);
router.get('/all', authenticate('Bearer'), getCategories);
router.delete('/:categoryName', authenticate('Bearer'), authorize(['admin']), deleteCategory)

module.exports = router;
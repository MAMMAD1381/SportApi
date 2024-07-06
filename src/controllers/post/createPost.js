// utils
const CustomError = require('../../utils/CustomError')

// models
const User = require('../../models/User')
const Post = require('../../models/Post')
const Category = require('../../models/Category')

const createPost = async (req, res, next) => {
  const userId = req.user._id
  const { title, description, category } = req.body
  try {
    const categoryExists = await Category.findOne({name: category})
    if(!categoryExists) return next(new CustomError('category not found', 404))
      
    let post = new Post({title, description, category, author: userId})
    post = await post.save()
      
    let user = await User.findById(userId)
    user.posts.push(post._id)
    await user.save()

    categoryExists.posts.push(post._id)
    await categoryExists.save()

    res.status(201).json({ message: 'post created successfully', post })
  } catch (error) {
    return next(new CustomError('post creation failed', 500, error.message))
  }
}

module.exports = createPost

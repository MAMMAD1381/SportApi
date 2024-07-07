// utils
const CustomError = require('../../utils/CustomError')

// models
const User = require('../../models/User')
const Post = require('../../models/Post')
const Category = require('../../models/Category')

const updatePost = async (req, res, next) => {
  const userId = req.user._id
  const { postId } = req.params
  const { title, description, category } = req.body
  try {
    const categoryExists = await Category.findOne({name: category})
    if(!categoryExists) return next(new CustomError('category not found', 404))

    let user = await User.findById(userId)
    if(!user.posts.includes(postId)) return next(new CustomError("this post doesn't belongs to you", 403))
    
    let post = await Post.findById(postId);
    const oldCategory = await Category.findOne({name: post.category})
    oldCategory.posts = oldCategory.posts.filter(post => post.toString() !== postId);
    await oldCategory.save()

    const newCategory = await Category.findOne({name: category})
    newCategory.posts.push(postId)
    await newCategory.save()

    post = await Post.findByIdAndUpdate(postId, {title, description, category, isApproved: 'pending'}, { new: true, runValidators: true })

    res.status(200).json({ message: 'post updated successfully', post })
  } catch (error) {
    return next(new CustomError('post updating failed', 500, error.message))
  }
}

module.exports = updatePost

// utils
const CustomError = require('../../utils/CustomError')

// models
const Post = require('../../models/Post')
const User = require('../../models/User')
const Category = require('../../models/Category')

const deletePost = async (req, res, next) => {
  
  const userId = req.user._id
  const {postId} = req.params
  try {
    
    let post = await Post.findById(postId)
    if(!post) return next(new CustomError('post not found', 404))
    
    let user = await User.findById(userId)
    if(!user.posts.includes(postId)) return next(new CustomError("post doesn't belong to this user", 403))

    const category = await Category.findOne({name: post.category})
    category.posts = category.posts.filter((post) => post.toString() !== postId)
    await category.save()

    await post.deleteOne()

    user.posts = user.posts.filter((post) => post.toString() !== postId)
    await user.save()



    res.status(200).json({ message: "deleting post successfully" })
  } catch (error) {
    return next(new CustomError("deleting post failed", 500, error.message))
  }
}

module.exports = deletePost

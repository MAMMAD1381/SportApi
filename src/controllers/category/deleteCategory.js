// utils
const CustomError = require('../../utils/CustomError')

// models
const Post = require('../../models/Post')
const Category = require('../../models/Category')

const deleteCategory = async (req, res, next) => {
  
  const {categoryName} = req.params
  try {
    
    let category = await Category.findOne({name: categoryName})
    if(!category) return next(new CustomError('category not found', 404))

    const posts = category.posts

    for(let postId of posts){
      const post = await Post.findById(postId)
      post.category = 'other'
      await post.save()
    }

    await category.deleteOne()
  
    res.status(200).json({ message: "deleting category successfully" })
  } catch (error) {
    return next(new CustomError("deleting category failed", 500, error.message))
  }
}

module.exports = deleteCategory

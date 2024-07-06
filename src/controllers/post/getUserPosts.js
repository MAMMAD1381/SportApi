// utils
const CustomError = require('../../utils/CustomError')

// models
const User = require('../../models/User')
const Post = require('../../models/Post')

const getUserPosts = async (req, res, next) => {
  const {username} = req.params
  try {
    let user = await User.findOne({username})
    const posts = []
    for(let postId of user.posts){
      const post = await Post.findById(postId)
      posts.push(post)
    }
    
    res.status(200).json({ message: "fetching user's posts successfully", posts })
  } catch (error) {
    return next(new CustomError("fetching user's posts failed", 500, error.message))
  }
}

module.exports = getUserPosts

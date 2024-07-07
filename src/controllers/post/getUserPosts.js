// utils
const CustomError = require('../../utils/CustomError')

// models
const User = require('../../models/User')
const Post = require('../../models/Post')
const {isAccepted, isBlocked} = require('../../utils/accessRights')

const getUserPosts = async (req, res, next) => {
  const {username} = req.params
  try {
    let user = await User.findOne({username})
    if(!user) return next(new CustomError("user not found", 404))
    const posts = []
    for(let postId of user.posts){
      const post = await Post.findById(postId)
      if(isAccepted(user, post) && !isBlocked(user, post))
        posts.push(post)
    }
    
    res.status(200).json({ message: "fetching user's posts successfully", posts })
  } catch (error) {
    return next(new CustomError("fetching user's posts failed", 500, error.message))
  }
}

module.exports = getUserPosts

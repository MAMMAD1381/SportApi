// utils
const CustomError = require('../../utils/CustomError')

// models
const Post = require('../../models/Post')
const { isAccepted, isBlocked } = require('../../utils/accessRights')

const getAllPosts = async (req, res, next) => {
  const user = req.user
  try {
    const posts = await Post.find()
    const accessiblePosts = []
    for(let post of posts){
      if(isAccepted(user, post) && !isBlocked(user, post))
        accessiblePosts.push(post)
    }
    res.status(200).json({ message: "fetching all posts successfully", posts: accessiblePosts })
  } catch (error) {
    return next(new CustomError("fetching all posts failed", 500, error.message))
  }
}

module.exports = getAllPosts

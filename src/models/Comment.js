const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const commentSchema = new Schema({
  author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
  },
  body: {
      type: String,
      required: true
  },
  post: {
      type: Schema.Types.ObjectId,
      ref: 'Post',
      required: true
  },
  isApproved: {
    type: String,
    enum: ['pending', 'accepted', 'rejected'],
    default: 'pending'
  },
}, { timestamps: true });

const Comment = mongoose.model('Comment', commentSchema);
module.exports = Comment;

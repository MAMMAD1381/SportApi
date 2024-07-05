const postSchema = new Schema({
  title: {
      type: String,
      required: true
  },
  description: {
      type: String,
      required: true
  },
  img: {
      type: String
  },
  date: {
      type: Date,
      default: Date.now
  },
  category: {
      type: String,
      enum: ['Football', 'Basketball', 'Tennis', 'Cricket', 'Baseball', 'Others'],
      required: true
  },
  views: {
      type: Number,
      default: 0
  },
  likes: {
      type: Number,
      default: 0
  },
  comments: [{
      type: Schema.Types.ObjectId,
      ref: 'Comment'
  }],
  isApproved: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending'
  },
  isBlocked: {
      type: Boolean,
      default: false
  }
}, { timestamps: true });

const Post = mongoose.model('Post', postSchema);
module.exports = Post;

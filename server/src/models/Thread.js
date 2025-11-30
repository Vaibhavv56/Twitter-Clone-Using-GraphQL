import mongoose from 'mongoose';

const threadSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true,
    maxlength: 280
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  retweets: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  replies: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Reply'
  }],
  isRetweet: {
    type: Boolean,
    default: false
  },
  originalThread: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Thread'
  }
}, {
  timestamps: true
});

export default mongoose.model('Thread', threadSchema);
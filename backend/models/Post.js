import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  platform: {
    type: String,
    required: true,
    enum: ['Instagram', 'Twitter', 'LinkedIn', 'YouTube']
  },
  postUrl: {
    type: String,
    default: ''
  },
  content: {
    type: String,
    required: true
  },
  likes: {
    type: Number,
    default: 0
  },
  comments: {
    type: Number,
    default: 0
  },
  shares: {
    type: Number,
    default: 0
  },
  views: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

export default mongoose.model('Post', postSchema);
const mongoose = require('mongoose')

const bookmarkSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  post: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true },
  folder: { type: String, default: 'Bookmarks' },
  createdAt: { type: Date, default: Date.now }
})

// Ensure unique bookmark per user-post
bookmarkSchema.index({ user: 1, post: 1 }, { unique: true })

module.exports = mongoose.model('Bookmark', bookmarkSchema)

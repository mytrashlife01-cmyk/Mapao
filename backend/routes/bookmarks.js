const express = require('express')
const router = express.Router()
const Bookmark = require('../models/Bookmark')
const Post = require('../models/Post')
const { protect } = require('../middleware/auth')

// Get user's bookmarks
router.get('/', protect, async (req, res, next) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user._id })
      .populate('post')
      .sort({ createdAt: -1 })
    res.json({ bookmarks, count: bookmarks.length })
  } catch (error) {
    next(error)
  }
})

// Add bookmark
router.post('/:postId', protect, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.postId)
    if (!post) return res.status(404).json({ message: 'Post not found' })

    const existing = await Bookmark.findOne({ user: req.user._id, post: req.params.postId })
    if (existing) return res.status(400).json({ message: 'Already bookmarked' })

    const bookmark = await Bookmark.create({
      user: req.user._id,
      post: req.params.postId
    })

    // Add to post's savedBy array
    post.savedBy.push(req.user._id)
    await post.save()

    await bookmark.populate('post')
    res.status(201).json({ bookmark, saved: true })
  } catch (error) {
    next(error)
  }
})

// Remove bookmark
router.delete('/:postId', protect, async (req, res, next) => {
  try {
    const bookmark = await Bookmark.findOneAndDelete({
      user: req.user._id,
      post: req.params.postId
    })

    if (!bookmark) return res.status(404).json({ message: 'Bookmark not found' })

    // Remove from post's savedBy array
    await Post.findByIdAndUpdate(req.params.postId, {
      $pull: { savedBy: req.user._id }
    })

    res.json({ message: 'Bookmark removed', saved: false })
  } catch (error) {
    next(error)
  }
})

// Check if post is bookmarked
router.get('/check/:postId', protect, async (req, res, next) => {
  try {
    const bookmarked = await Bookmark.findOne({
      user: req.user._id,
      post: req.params.postId
    })
    res.json({ bookmarked: !!bookmarked })
  } catch (error) {
    next(error)
  }
})

module.exports = router

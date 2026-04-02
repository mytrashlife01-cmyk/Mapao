const express = require('express')
const router = express.Router()
const Post = require('../models/Post')

// Get trending hashtags
router.get('/trending', async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 20

    // Get all posts and count hashtag usage
    const posts = await Post.find({ isDraft: false, privacy: 'public' }, { hashtags: 1 })

    const hashtagCounts = {}
    posts.forEach(post => {
      post.hashtags?.forEach(tag => {
        hashtagCounts[tag] = (hashtagCounts[tag] || 0) + 1
      })
    })

    // Sort by count and get top hashtags
    const trending = Object.entries(hashtagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([tag, count]) => ({ tag, count }))

    res.json({ trending })
  } catch (error) {
    next(error)
  }
})

// Get posts by hashtag
router.get('/:hashtag', async (req, res, next) => {
  try {
    const tag = req.params.hashtag.toLowerCase()
    const posts = await Post.find({
      hashtags: tag,
      isDraft: false,
      privacy: 'public'
    })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 })
    res.json({ posts, count: posts.length })
  } catch (error) {
    next(error)
  }
})

module.exports = router

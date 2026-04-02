const express = require('express')
const router = express.Router()
const Post = require('../models/Post')
const User = require('../models/User')

// Global search
router.get('/', async (req, res, next) => {
  try {
    const { query, type = 'all' } = req.query

    if (!query || query.trim().length === 0) {
      return res.json({ posts: [], users: [], hashtags: [] })
    }

    const searchRegex = new RegExp(query, 'i')

    let results = {}

    if (type === 'all' || type === 'posts') {
      results.posts = await Post.find({
        $or: [
          { title: searchRegex },
          { content: searchRegex },
          { tags: searchRegex }
        ],
        isDraft: false,
        privacy: 'public'
      })
        .populate('author', 'name avatar')
        .limit(10)
        .sort({ createdAt: -1 })
    }

    if (type === 'all' || type === 'users') {
      results.users = await User.find({
        $or: [
          { name: searchRegex },
          { username: searchRegex },
          { bio: searchRegex }
        ]
      })
        .select('name username avatar bio followers')
        .limit(10)
    }

    if (type === 'all' || type === 'hashtags') {
      const posts = await Post.find(
        { hashtags: { $in: [searchRegex] }, isDraft: false },
        { hashtags: 1 }
      )
      const hashtags = []
      posts.forEach(post => {
        post.hashtags.forEach(tag => {
          if (tag.match(searchRegex) && !hashtags.includes(tag)) {
            hashtags.push(tag)
          }
        })
      })
      results.hashtags = hashtags.slice(0, 10)
    }

    res.json(results)
  } catch (error) {
    next(error)
  }
})

module.exports = router

const express = require('express')
const Post = require('../models/Post')
const Notification = require('../models/Notification')
const { getMentionedUsers } = require('../utils/mentionDetector')
const { protect } = require('../middleware/auth')

const router = express.Router()

// Helper: Extract hashtags from content
const extractHashtags = (content) => {
  const regex = /#(\w+)/g
  const matches = content.match(regex) || []
  return matches.map(tag => tag.substring(1).toLowerCase())
}

// Create post
router.post('/', protect, async (req, res, next) => {
  try {
    const { title, content, featuredImage, images, tags, privacy, isDraft, category } = req.body
    if (!title || !content) return res.status(400).json({ message: 'Title and content are required' })

    const post = await Post.create({
      author: req.user._id,
      title,
      content,
      featuredImage: featuredImage || '',
      images: Array.isArray(images) ? images : [],
      tags: Array.isArray(tags) ? tags : [],
      hashtags: isDraft ? [] : extractHashtags(content),
      category: category || 'General',
      privacy: ['public', 'friends', 'private'].includes(privacy) ? privacy : 'public',
      isDraft: isDraft || false,
      likes: []
    })

    // Create mention notifications (only for published posts)
    if (!isDraft) {
      const mentionedUsers = await getMentionedUsers(content)
      for (const mentionedUser of mentionedUsers) {
        if (mentionedUser._id.toString() !== req.user._id.toString()) {
          if (mentionedUser.notificationPreferences?.mentions) {
            await Notification.create({
              recipient: mentionedUser._id,
              initiator: req.user._id,
              type: 'mention',
              post: post._id,
              message: `mentioned you in a post`
            })
          }
        }
      }
    }

    res.status(201).json(post)
  } catch (error) {
    next(error)
  }
})

// Get all posts w/author
router.get('/', async (req, res, next) => {
  try {
    const { category } = req.query

    const filter = {}
    // If category query is provided and not 'Popular', enforce strict filtering
    if (category && category.toLowerCase() !== 'popular') {
      // Case-insensitive match and exact category
      filter.category = new RegExp(`^${category.trim()}$`, 'i')
    }

    const posts = await Post.find(filter).populate('author', '-password').sort({ createdAt: -1 })
    res.json({ posts })
  } catch (error) {
    next(error)
  }
})

// Get single post
router.get('/:id', async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', '-password')
    if (!post) return res.status(404).json({ message: 'Post not found' })
    
    // Track view for authenticated users (don't track multiple views from same user)
    if (req.headers.authorization) {
      try {
        const token = req.headers.authorization.split(' ')[1]
        const { verify } = require('../config/jwt')
        const decoded = verify(token)
        if (decoded && !post.views.some(id => id.toString() === decoded.id.toString())) {
          post.views.push(decoded.id)
          post.viewCount = post.views.length
          await post.save()
        }
      } catch (err) {
        // Just log and continue if token verification fails
        console.log('View tracking: Auth verification failed (non-blocking)')
      }
    } else {
      // For unauthenticated users, just increment generic view count
      post.viewCount = (post.viewCount || 0) + 1
      await post.save()
    }
    
    res.json(post)
  } catch (error) {
    next(error)
  }
})

// Get user's posts
router.get('/user/:id', async (req, res, next) => {
  try {
    const posts = await Post.find({ author: req.params.id }).populate('author', '-password').sort({ createdAt: -1 })
    res.json(posts)
  } catch (error) {
    next(error)
  }
})

// Update post
router.put('/:id', protect, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
    if (!post) return res.status(404).json({ message: 'Post not found' })
    if (post.author.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    const { title, content, featuredImage, images, tags, privacy, category } = req.body
    post.title = title || post.title
    post.content = content || post.content
    post.featuredImage = featuredImage || post.featuredImage
    if (Array.isArray(images)) post.images = images
    if (Array.isArray(tags)) post.tags = tags
    if (['public', 'friends', 'private'].includes(privacy)) post.privacy = privacy
    if (category) post.category = category
    post.updatedAt = Date.now()
    await post.save()

    res.json(post)
  } catch (error) {
    next(error)
  }
})

// Delete post
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
    if (!post) return res.status(404).json({ message: 'Post not found' })
    if (post.author.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    await post.remove()
    res.json({ message: 'Post deleted' })
  } catch (error) {
    next(error)
  }
})

// Like / unlike
router.post('/:id/like', protect, async (req, res, next) => {
  try {
    console.log('\n' + '='.repeat(70))
    const post = await Post.findById(req.params.id).populate('author')
    if (!post) return res.status(404).json({ message: 'Post not found' })

    console.log('📍 LIKE ENDPOINT - POST FOUND')
    console.log('   🔹 Liker:', { id: req.user._id, name: req.user.name })
    console.log('   🔹 Post Author:', { id: post.author._id, name: post.author.name })
    console.log('   🔹 Same person?', req.user._id.toString() === post.author._id.toString())

    const likedIndex = post.likes.findIndex(uid => uid.toString() === req.user._id.toString())
    let liked = false
    
    if (likedIndex === -1) {
      post.likes.push(req.user._id)
      liked = true
      console.log('   ✅ Like added. Total likes:', post.likes.length)

      if (post.author._id.toString() !== req.user._id.toString()) {
        const author = await require('../models/User').findById(post.author._id)
        console.log('   📄 Author preferences:', { likes: author?.notificationPreferences?.likes })
        
        if (author?.notificationPreferences?.likes) {
          const notification = await Notification.create({
            recipient: post.author._id,
            initiator: req.user._id,
            type: 'like',
            post: post._id,
            message: `liked your post`
          })
          console.log('   ✅✅ NOTIFICATION CREATED:', notification._id)
        } else {
          console.log('   ⚠️  Likes disabled for this user')
        }
      } else {
        console.log('   ⏭️  Skipping (user liked own post)')
      }

      // Check milestone notifications (10, 50, 100 likes)
      const milestones = [10, 50, 100, 500, 1000]
      const newLikeCount = post.likes.length
      for (const milestone of milestones) {
        if (newLikeCount === milestone && post.author._id.toString() !== req.user._id.toString()) {
          const author = await require('../models/User').findById(post.author._id)
          if (author?.notificationPreferences?.milestones) {
            await Notification.create({
              recipient: post.author._id,
              initiator: post.author._id,
              type: 'milestone',
              post: post._id,
              message: `Your post reached ${milestone} likes! 🎉`
            })
            console.log(`   🎉 Milestone notification created for ${milestone} likes`)
          }
        }
      }
    } else {
      post.likes.splice(likedIndex, 1)
      liked = false
      console.log('   ❌ Like removed')
      
      if (post.author._id.toString() !== req.user._id.toString()) {
        await Notification.deleteMany({
          recipient: post.author._id,
          initiator: req.user._id,
          type: 'like',
          post: post._id
        })
        console.log('   🗑️  Like notification deleted')
      }
    }

    await post.save()
    console.log('   📊 FINAL:', { liked, totalLikes: post.likes.length })
    console.log('='.repeat(70) + '\n')
    res.json({ liked, likes: post.likes.length })
  } catch (error) {
    console.error('❌ ERROR in like endpoint:', error.message)
    console.error(error.stack)
    next(error)
  }
})

// Track view (public - for unauthenticated users)
router.post('/:id/view', async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
    if (!post) return res.status(404).json({ message: 'Post not found' })

    // If authenticated, don't track duplicate views from same user
    if (req.headers.authorization) {
      try {
        const token = req.headers.authorization.split(' ')[1]
        const { verify } = require('../config/jwt')
        const decoded = verify(token)
        if (decoded && !post.views.some(id => id.toString() === decoded.id.toString())) {
          post.views.push(decoded.id)
          post.viewCount = post.views.length
          await post.save()
        }
      } catch (err) {
        // Just increment if auth fails
        post.viewCount = (post.viewCount || 0) + 1
        await post.save()
      }
    } else {
      // For unauthenticated users, just increment generic view count
      post.viewCount = (post.viewCount || 0) + 1
      await post.save()
    }

    res.json({ viewCount: post.viewCount })
  } catch (error) {
    next(error)
  }
})

// Get personalized feed
router.get('/feed/personalized', protect, async (req, res, next) => {
  try {
    const User = require('../models/User')
    const user = await User.findById(req.user._id)
    
    // Get posts from users they follow
    const posts = await Post.find({
      author: { $in: user.following },
      isDraft: false,
      privacy: 'public'
    })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 })
      .limit(20)

    res.json({ posts })
  } catch (error) {
    next(error)
  }
})

// Get user's drafts
router.get('/drafts/all', protect, async (req, res, next) => {
  try {
    const drafts = await Post.find({
      author: req.user._id,
      isDraft: true
    }).sort({ updatedAt: -1 })

    res.json({ drafts, count: drafts.length })
  } catch (error) {
    next(error)
  }
})

// Save/publish draft
router.post('/:id/publish', protect, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
    if (!post) return res.status(404).json({ message: 'Post not found' })
    if (post.author.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    post.isDraft = false
    post.hashtags = extractHashtags(post.content)
    await post.save()

    res.json({ message: 'Post published', post })
  } catch (error) {
    next(error)
  }
})

// Create draft
router.post('/draft/create', protect, async (req, res, next) => {
  try {
    const { title, content, featuredImage, images, tags } = req.body

    const post = await Post.create({
      author: req.user._id,
      title: title || 'Untitled Draft',
      content: content || '',
      featuredImage: featuredImage || '',
      images: Array.isArray(images) ? images : [],
      tags: Array.isArray(tags) ? tags : [],
      isDraft: true,
      hashtags: []
    })

    res.status(201).json({ post })
  } catch (error) {
    next(error)
  }
})

// Get current user's posts (including drafts) for analytics
router.get('/analytics/my-posts', protect, async (req, res, next) => {
  try {
    const posts = await Post.find({ author: req.user._id })
      .populate('author', '-password')
      .populate('likes', 'name avatar')
      .populate('comments', 'content author createdAt')
      .sort({ createdAt: -1 })
    
    res.json(posts)
  } catch (error) {
    next(error)
  }
})

// Get recommendations (users to follow)
router.get('/recommendations/users', protect, async (req, res, next) => {
  try {
    const User = require('../models/User')
    const limit = parseInt(req.query.limit) || 5
    
    const user = await User.findById(req.user._id)
    
    // Get users that have posts but user doesn't follow
    const recommendations = await User.find({
      _id: { 
        $nin: [...user.following, user._id],
        $exists: true
      }
    })
      .select('name avatar bio followers')
      .limit(limit)

    res.json({ recommendations })
  } catch (error) {
    next(error)
  }
})

module.exports = router

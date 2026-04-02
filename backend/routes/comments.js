const express = require('express')
const Comment = require('../models/Comment')
const Post = require('../models/Post')
const Notification = require('../models/Notification')
const { getMentionedUsers } = require('../utils/mentionDetector')
const { protect } = require('../middleware/auth')

const router = express.Router()

router.get('/:postId', async (req, res, next) => {
  try {
    const comments = await Comment.find({ post: req.params.postId }).populate('author', '-password').sort({ createdAt: -1 })
    res.json(comments)
  } catch (error) {
    next(error)
  }
})

router.post('/', protect, async (req, res, next) => {
  try {
    const { postId, content, parentCommentId } = req.body
    if (!postId || !content) return res.status(400).json({ message: 'Post and content are required' })

    const post = await Post.findById(postId).populate('author')
    if (!post) return res.status(404).json({ message: 'Post not found' })

    const comment = await Comment.create({
      post: postId,
      author: req.user._id,
      content,
      parentComment: parentCommentId || null
    })

    // Check notification preference
    const User = require('../models/User')
    const user = await User.findById(post.author._id)
    const notifyType = parentCommentId ? 'replies' : 'comments'
    
    // Notify post author about comment (if it's a new comment, not a reply)
    if (!parentCommentId && user?.notificationPreferences?.[notifyType] && 
        post.author._id.toString() !== req.user._id.toString()) {
      await Notification.create({
        recipient: post.author._id,
        initiator: req.user._id,
        type: 'comment',
        post: postId,
        comment: comment._id,
        message: `commented on your post`
      })
      console.log('✅ Comment notification created for post author')
    }

    // Notify parent comment author about reply
    if (parentCommentId) {
      const parentComment = await Comment.findById(parentCommentId)
      if (parentComment && parentComment.author.toString() !== req.user._id.toString()) {
        const parentAuthor = await User.findById(parentComment.author)
        if (parentAuthor?.notificationPreferences?.replies) {
          await Notification.create({
            recipient: parentComment.author,
            initiator: req.user._id,
            type: 'reply',
            post: postId,
            comment: comment._id,
            message: `replied to your comment`
          })
          console.log('✅ Reply notification created for comment author')
        }
      }
    }

    // Create mention notifications in comment
    const mentionedUsers = await getMentionedUsers(content)
    for (const mentionedUser of mentionedUsers) {
      if (mentionedUser._id.toString() !== req.user._id.toString()) {
        if (mentionedUser.notificationPreferences?.mentions) {
          await Notification.create({
            recipient: mentionedUser._id,
            initiator: req.user._id,
            type: 'mention',
            post: postId,
            comment: comment._id,
            message: `mentioned you in a comment`
          })
        }
      }
    }

    const populatedComment = await Comment.findById(comment._id).populate('author', '-password')
    res.status(201).json(populatedComment)
  } catch (error) {
    console.error('Error creating comment:', error.message)
    next(error)
  }
})

router.get('/user/:userId', protect, async (req, res, next) => {
  try {
    const comments = await Comment.find({ author: req.params.userId }).populate('post').sort({ createdAt: -1 })
    res.json(comments)
  } catch (error) {
    next(error)
  }
})

router.delete('/:id', protect, async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id).populate('post')
    if (!comment) return res.status(404).json({ message: 'Comment not found' })

    if (comment.author.toString() !== req.user._id.toString() && comment.post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this comment' })
    }

    await comment.remove()
    res.json({ message: 'Comment deleted' })
  } catch (error) {
    next(error)
  }
})

module.exports = router

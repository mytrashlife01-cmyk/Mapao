const jwt = require('jsonwebtoken')
const User = require('../models/User')

const protect = async (req, res, next) => {
  // allow passport session user if available
  if (req.user) {
    return next()
  }

  let token = req.headers.authorization
  if (token && token.startsWith('Bearer ')) {
    token = token.split(' ')[1]
  }

  // also allow token in query for redirection flows (client->browser redirect)
  if (!token) {
    token = req.query?.token
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, token missing' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = await User.findById(decoded.id).select('-password')
    req.token = token

    if (!req.user) {
      return res.status(401).json({ message: 'Not authorized, user not found' })
    }
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Not authorized, invalid token' })
  }
}

const adminOnly = (req, res, next) => {
  if (!req.user || !req.user.isAdmin) {
    return res.status(403).json({ message: 'Admin access required' })
  }
  next()
}

module.exports = { protect, adminOnly }

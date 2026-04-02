const User = require('../models/User')

/**
 * Detect mentions in text (e.g., @username)
 * Returns array of username strings found in text
 */
function detectMentions(text) {
  const mentionRegex = /@(\w+)/g
  const matches = text.match(mentionRegex)
  if (!matches) return []
  return matches.map(match => match.substring(1)) // Remove @
}

/**
 * Find users by usernames
 * Returns array of user objects
 */
async function findMentionedUsers(usernames) {
  try {
    const users = await User.find({ username: { $in: usernames } })
    return users
  } catch (error) {
    console.error('Error finding mentioned users:', error.message)
    return []
  }
}

/**
 * Get mentioned users and usernames from content
 */
async function getMentionedUsers(content) {
  const usernames = detectMentions(content)
  if (usernames.length === 0) return []
  
  const mentionedUsers = await findMentionedUsers(usernames)
  return mentionedUsers
}

module.exports = {
  detectMentions,
  findMentionedUsers,
  getMentionedUsers
}

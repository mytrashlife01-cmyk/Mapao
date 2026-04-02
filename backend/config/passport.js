const passport = require('passport')
const GoogleStrategy = require('passport-google-oauth20').Strategy
const GitHubStrategy = require('passport-github2').Strategy
const TwitterStrategy = require('passport-twitter').Strategy
const AppleStrategy = require('passport-apple')
const User = require('../models/User')

const createOrUpdateOAuthUser = async (profile, provider) => {
  const email = profile.emails?.[0]?.value
  const providerId = profile.id

  let user = await User.findOne({ 'authProviders.provider': provider, 'authProviders.providerId': providerId })

  if (!user && email) {
    user = await User.findOne({ email })
  }

  if (!user) {
    const usernameBase = (profile.username || profile.displayName || email?.split('@')[0] || 'user').replace(/\s+/g, '').toLowerCase()
    user = await User.create({
      name: profile.displayName || usernameBase,
      email: email || `${usernameBase}@${provider}.local`,
      username: usernameBase,
      password: null,
      avatar: profile.photos?.[0]?.value || '',
      isEmailVerified: !!email,
      authProviders: [{ provider, providerId }]
    })
  } else {
    const existingProvider = user.authProviders.find(p => p.provider === provider && p.providerId === providerId)
    if (!existingProvider) {
      user.authProviders.push({ provider, providerId })
    }
    user.name = user.name || profile.displayName
    user.avatar = user.avatar || profile.photos?.[0]?.value || user.avatar
    user.isEmailVerified = user.isEmailVerified || !!email
    if (!user.username) {
      user.username = profile.username || user.email?.split('@')[0]
    }
    await user.save()
  }

  return user
}

// Uncomment OAuth strategies when you have valid credentials

if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
  console.warn('Google OAuth not enabled: missing GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET')
} else {
  passport.use(new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: `${process.env.BACKEND_URL}/api/auth/google/callback`
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const user = await createOrUpdateOAuthUser(profile, 'google')
        done(null, user)
      } catch (err) {
        done(err, null)
      }
    }
  ))
}

// if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
//   passport.use(new GitHubStrategy(
//     {
//       clientID: process.env.GITHUB_CLIENT_ID,
//       clientSecret: process.env.GITHUB_CLIENT_SECRET,
//       callbackURL: `${process.env.BACKEND_URL}/api/auth/github/callback`,
//       scope: ['user:email']
//     },
//     async (accessToken, refreshToken, profile, done) => {
//       try {
//         const user = await createOrUpdateOAuthUser(profile, 'github')
//         done(null, user)
//       } catch (err) {
//         done(err, null)
//       }
//     }
//   ))
// }

// if (process.env.TWITTER_CLIENT_ID && process.env.TWITTER_CLIENT_SECRET) {
//   passport.use(new TwitterStrategy(
//     {
//       consumerKey: process.env.TWITTER_CLIENT_ID,
//       consumerSecret: process.env.TWITTER_CLIENT_SECRET,
//       callbackURL: `${process.env.BACKEND_URL}/api/auth/twitter/callback`,
//       includeEmail: true
//     },
//     async (token, tokenSecret, profile, done) => {
//       try {
//         const user = await createOrUpdateOAuthUser(profile, 'twitter')
//         done(null, user)
//       } catch (err) {
//         done(err, null)
//       }
//     }
//   ))
// }

// if (process.env.APPLE_CLIENT_ID && process.env.APPLE_TEAM_ID && process.env.APPLE_KEY_ID) {
//   passport.use(new AppleStrategy(
//     {
//       clientID: process.env.APPLE_CLIENT_ID,
//       teamID: process.env.APPLE_TEAM_ID,
//       keyID: process.env.APPLE_KEY_ID,
//       privateKeyString: process.env.APPLE_PRIVATE_KEY,
//       callbackURL: `${process.env.BACKEND_URL}/api/auth/apple/callback`,
//       passReqToCallback: false,
//       scope: ['name', 'email']
//     },
//     async (accessToken, refreshToken, idToken, profile, done) => {
//       try {
//         const user = await createOrUpdateOAuthUser(profile, 'apple')
//         done(null, user)
//       } catch (err) {
//         done(err, null)
//       }
//     }
//   ))
// }

passport.serializeUser((user, done) => done(null, user.id))
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id)
    done(null, user)
  } catch (err) {
    done(err, null)
  }
})

module.exports = passport

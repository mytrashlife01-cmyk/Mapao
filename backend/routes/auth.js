const express = require('express')
const jwt = require('jsonwebtoken')
const passport = require('passport')
const crypto = require('crypto')
const nodemailer = require('nodemailer')
const User = require('../models/User')
const { protect } = require('../middleware/auth')

const router = express.Router()

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '7d' })
}

const sendMagicLinkEmail = async (email, token) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  })

  const link = `${process.env.FRONTEND_URL}/magic-link?token=${token}`

  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: email,
    subject: 'Your magic login link',
    html: `<p>Click <a href="${link}">here</a> to sign in.</p><p>Link expires in 15 minutes.</p>`
  })
}

router.post('/guest', async (req, res, next) => {
  try {
    // Create a temporary guest account
    const guestId = crypto.randomBytes(6).toString('hex')
    const email = `guest-${guestId}@example.com`
    const name = `Guest ${guestId}`
    const user = await User.create({
      name,
      email,
      password: null,
      avatar: `https://i.pravatar.cc/150?u=${email}`,
      isAdmin: false,
      isEmailVerified: false,
      authProviders: [{ provider: 'guest', providerId: guestId }],
      notificationPreferences: {
        likes: true,
        comments: true,
        replies: true,
        follows: true,
        mentions: true,
        milestones: true,
        emailNotifications: false,
        pushNotifications: false
      }
    })

    console.log('👤 Guest account created:', { userId: user._id, email: user.email })
    const token = generateToken(user._id)
    res.json({ ...user.toJSON(), token })
  } catch (error) {
    next(error)
  }
})

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) return res.status(400).json({ message: 'All fields are required' })

    const existing = await User.findOne({ email })
    if (existing) return res.status(400).json({ message: 'Email already in use' })

    const existingUsers = await User.countDocuments()
    const isAdmin = existingUsers === 0

    const user = await User.create({
      name,
      email,
      password,
      avatar: `https://i.pravatar.cc/150?u=${email}`,
      isAdmin,
      isEmailVerified: false,
      authProviders: [{ provider: 'local', providerId: email }],
      notificationPreferences: {
        likes: true,
        comments: true,
        replies: true,
        follows: true,
        mentions: true,
        milestones: true,
        emailNotifications: false,
        pushNotifications: false
      }
    })

    console.log('👤 User registered:', { userId: user._id, email: user.email })
    const token = generateToken(user._id)
    res.status(201).json({ ...user.toJSON(), token })
  } catch (error) {
    next(error)
  }
})

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user || !user.password || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    user.lastLogin = new Date()
    user.loginCount = (user.loginCount || 0) + 1
    await user.save()

    const token = generateToken(user._id)
    res.json({ ...user.toJSON(), token })
  } catch (error) {
    next(error)
  }
})

router.get('/me', protect, async (req, res, next) => {
  try {
    res.json({ ...req.user.toJSON(), token: req.headers.authorization?.split(' ')[1] || '' })
  } catch (error) {
    next(error)
  }
})

router.post('/magic-link', async (req, res, next) => {
  try {
    const { email } = req.body
    if (!email) return res.status(400).json({ message: 'Email is required' })

    const user = await User.findOne({ email })
    if (!user) return res.status(404).json({ message: 'Email not registered' })

    const token = crypto.randomBytes(32).toString('hex')
    user.magicLinkToken = crypto.createHash('sha256').update(token).digest('hex')
    user.magicLinkExpires = Date.now() + 15 * 60 * 1000
    await user.save()

    await sendMagicLinkEmail(email, token)
    res.json({ message: 'Magic link sent' })
  } catch (error) {
    next(error)
  }
})

router.post('/magic-link/verify', async (req, res, next) => {
  try {
    const { token } = req.body
    if (!token) return res.status(400).json({ message: 'Token is required' })

    const hashed = crypto.createHash('sha256').update(token).digest('hex')
    const user = await User.findOne({ magicLinkToken: hashed, magicLinkExpires: { $gt: Date.now() } })
    if (!user) return res.status(401).json({ message: 'Invalid or expired token' })

    user.magicLinkToken = undefined
    user.magicLinkExpires = undefined
    user.lastLogin = new Date()
    user.loginCount = (user.loginCount || 0) + 1
    await user.save()

    const jwtToken = generateToken(user._id)
    res.json({ ...user.toJSON(), token: jwtToken })
  } catch (error) {
    next(error)
  }
})

// OAuth routes - enabled when strategy present
router.get('/google', (req, res, next) => {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    return res.status(500).json({ message: 'Google OAuth is not configured' })
  }
  passport.authenticate('google', { scope: ['profile', 'email'] })(req, res, next)
})

// router.get('/github', passport.authenticate('github', { scope: ['user:email'] }))
// router.get('/github/callback', passport.authenticate('github', { session: false, failureRedirect: '/login' }), (req, res) => {
//   const token = generateToken(req.user._id)
//   res.redirect(`${process.env.FRONTEND_URL}/auth/success?token=${token}`)
// })

// router.get('/twitter', passport.authenticate('twitter'))
// router.get('/twitter/callback', passport.authenticate('twitter', { session: false, failureRedirect: '/login' }), (req, res) => {
//   const token = generateToken(req.user._id)
//   res.redirect(`${process.env.FRONTEND_URL}/auth/success?token=${token}`)
// })

// router.get('/apple', passport.authenticate('apple'))
// router.post('/apple/callback', passport.authenticate('apple', { session: false, failureRedirect: '/login' }), (req, res) => {
//   const token = generateToken(req.user._id)
//   res.redirect(`${process.env.FRONTEND_URL}/auth/success?token=${token}`)
// })

router.post('/logout', protect, async (req, res) => {
  res.json({ message: 'Logged out' })
})

// --- Account Linking ---
// Frontend sends GET on connect button, so this route should accept GET
router.get('/connect/:provider', protect, (req, res, next) => {
  const { provider } = req.params;
  const token = req.token || req.query?.token || ''
  const rawState = JSON.stringify({ action: 'link', provider, token })
  const state = encodeURIComponent(Buffer.from(rawState).toString('base64'))

  if (provider !== 'google') {
    return res.status(400).json({ message: 'Only google provider is available for which is configured' })
  }

  passport.authenticate('google', { session: false, scope: ['profile', 'email'], state })(req, res, next);
});

// Unified callback route for login + linking
router.get('/google/callback', (req, res, next) => {
  let linkToken;
  let linking = false;

  if (req.query.state) {
    try {
      const raw = Buffer.from(decodeURIComponent(req.query.state), 'base64').toString('utf8')
      const decodedState = JSON.parse(raw)
      if (decodedState?.action === 'link' && decodedState?.provider === 'google' && decodedState?.token) {
        linking = true
        linkToken = decodedState.token
      }
    } catch (err) {
      console.error('State parse error', err)
    }
  }

  passport.authenticate('google', { session: false, failureRedirect: '/login' }, async (err, oauthUser) => {
    if (err || !oauthUser) {
      return res.redirect(`${process.env.FRONTEND_URL}/auth/error?message=GoogleAuthFailed`)
    }

    if (linking && linkToken) {
      try {
        const decoded = jwt.verify(linkToken, process.env.JWT_SECRET)
        const existingUser = await User.findById(decoded.id)
        if (existingUser) {
          const googleProvider = oauthUser.authProviders?.find(p => p.provider === 'google')
          if (googleProvider && !existingUser.authProviders.some(p => p.provider === 'google' && p.providerId === googleProvider.providerId)) {
            existingUser.authProviders.push({ ...googleProvider, connectedAt: new Date() })
            await existingUser.save()
          }
          return res.redirect(`${process.env.FRONTEND_URL}/settings?linked=google`)
        }
      } catch (error) {
        console.error('Linking failed during token decode', error)
      }
    }

    const token = generateToken(oauthUser._id)
    res.redirect(`${process.env.FRONTEND_URL}/auth/success?token=${token}`)
  })(req, res, next)
});

router.delete('/disconnect/:provider', protect, async (req, res, next) => {
  const { provider } = req.params;
  req.user.authProviders = req.user.authProviders.filter(p => p.provider !== provider);
  await req.user.save();
  res.json({ message: `${provider} disconnected` });
});

// --- Session Management ---
router.get('/sessions', protect, async (req, res) => {
  // For demo: just return current session info
  res.json({ sessions: [{ id: 'current', lastLogin: req.user.lastLogin }] });
});

router.delete('/sessions/:id', protect, async (req, res) => {
  // For demo: only allow deleting current session
  res.json({ message: 'Session revoked' });
});

// --- Two-Factor Authentication (2FA) ---
const speakeasy = require('speakeasy');
router.post('/enable-2fa', protect, async (req, res) => {
  const secret = speakeasy.generateSecret();
  req.user.twoFactorSecret = secret.base32;
  req.user.twoFactorEnabled = true;
  await req.user.save();
  res.json({ otpauth_url: secret.otpauth_url });
});

router.post('/verify-2fa', protect, async (req, res) => {
  const { token } = req.body;
  const verified = speakeasy.totp.verify({
    secret: req.user.twoFactorSecret,
    encoding: 'base32',
    token
  });
  if (!verified) return res.status(401).json({ message: 'Invalid 2FA token' });
  res.json({ message: '2FA verified' });
});

// --- Email Verification ---
router.get('/verify-email/:token', async (req, res) => {
  const { token } = req.params;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(400).json({ message: 'Invalid token' });
    user.isEmailVerified = true;
    await user.save();
    res.redirect(`${process.env.FRONTEND_URL}/auth/verified`);
  } catch {
    res.status(400).json({ message: 'Invalid or expired token' });
  }
});

module.exports = router

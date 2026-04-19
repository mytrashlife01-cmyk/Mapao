// Load environment variables FIRST before importing anything that uses them
const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const passport = require('./config/passport');
const http = require('http');
const socketIo = require('socket.io');

// Import routes
const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');
const commentRoutes = require('./routes/comments');
const userRoutes = require('./routes/users');
const uploadRoutes = require('./routes/upload');
const notificationRoutes = require('./routes/notifications');
const bookmarkRoutes = require('./routes/bookmarks');
const searchRoutes = require('./routes/search');
const hashtagRoutes = require('./routes/hashtags');
const messageRoutes = require('./routes/messages');
const projectRoutes = require('./routes/projects');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Create HTTP server with Socket.IO
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: (origin, callback) => {
      if (!origin || process.env.NODE_ENV !== 'production') {
        callback(null, true)
        return
      }
      const isLocalOrigin = /^(https?:\/\/(localhost|127\.0\.0\.1|localhost\.local|192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3})(:\d+)?)$/.test(origin)
      if (isLocalOrigin) {
        callback(null, true)
      } else {
        callback(new Error('Not allowed by CORS'))
      }
    },
    credentials: true
  }
});

// Store active user connections
const activeUsers = new Map();

// Debug env values
console.log('GOOGLE_CLIENT_ID:', process.env.GOOGLE_CLIENT_ID)
console.log('GOOGLE_CLIENT_SECRET length:', process.env.GOOGLE_CLIENT_SECRET?.length)

// Flexible CORS for development
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || process.env.NODE_ENV !== 'production') {
      callback(null, true)
      return
    }
    const isLocalOrigin = /^(https?:\/\/(localhost|127\.0\.0\.1|localhost\.local|192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3})(:\d+)?)$/.test(origin)
    if (isLocalOrigin) {
      callback(null, true)
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  },
  credentials: true
}

console.log('✅ CORS enabled for:', ['http://localhost:5173', 'http://localhost:5174'])

// Middleware
app.use(cors(corsOptions))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(session({
  secret: process.env.SESSION_SECRET || 'change_this_secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: process.env.NODE_ENV === 'production', sameSite: 'lax' }
}))
app.use(passport.initialize())
app.use(passport.session())

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/users', userRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/bookmarks', bookmarkRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/hashtags', hashtagRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/projects', projectRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Error handler (should be last)
app.use(errorHandler);

// MongoDB Connection - FIXED VERSION
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB Connected Successfully');
    
    // Socket.IO connection handler
    io.on('connection', (socket) => {
      console.log('🔗 User connected:', socket.id);
      
      // User come online
      socket.on('user_online', (userId) => {
        activeUsers.set(userId, socket.id);
        io.emit('users_online', Array.from(activeUsers.keys()));
      });

      // Send real-time message
      socket.on('send_message', (messageData) => {
        const { conversationId, receiverId, senderId, content, timestamp } = messageData;
        const receiverSocketId = activeUsers.get(receiverId);
        
        if (receiverSocketId) {
          io.to(receiverSocketId).emit('receive_message', {
            conversationId,
            senderId,
            senderName: messageData.senderName,
            senderAvatar: messageData.senderAvatar,
            content,
            timestamp
          });
        }
      });

      // Typing indicator
      socket.on('user_typing', (data) => {
        const { receiverId, senderName } = data;
        const receiverSocketId = activeUsers.get(receiverId);
        if (receiverSocketId) {
          io.to(receiverSocketId).emit('user_typing_indicator', { senderName });
        }
      });

      // User stop typing
      socket.on('user_stop_typing', (receiverId) => {
        const receiverSocketId = activeUsers.get(receiverId);
        if (receiverSocketId) {
          io.to(receiverSocketId).emit('user_stop_typing');
        }
      });

      // User disconnects
      socket.on('disconnect', () => {
        // Remove user from active users
        for (let [userId, socketId] of activeUsers.entries()) {
          if (socketId === socket.id) {
            activeUsers.delete(userId);
            break;
          }
        }
        io.emit('users_online', Array.from(activeUsers.keys()));
        console.log('❌ User disconnected:', socket.id);
      });
    });

    server.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📡 API available at http://localhost:${PORT}/api`);
      console.log(`🔗 WebSocket connected via Socket.IO`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB Connection Error:', err.message);
    console.error('Please check:');
    console.error('1. MongoDB is installed and running');
    console.error('2. Your MONGODB_URI in .env is correct');
    console.error('3. MongoDB service is started');
    process.exit(1);
  });
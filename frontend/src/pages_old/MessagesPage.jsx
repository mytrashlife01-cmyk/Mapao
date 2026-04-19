import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import io from 'socket.io-client'

const MessagesPage = () => {
  const { user } = useAuth()
  const [conversations, setConversations] = useState([])
  const [selectedConversation, setSelectedConversation] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [typing, setTyping] = useState(false)
  const socketRef = useRef(null)
  const typingTimeoutRef = useRef(null)

  const token = localStorage.getItem('token') || sessionStorage.getItem('token')

  useEffect(() => {
    if (user) {
      // Initialize Socket.IO
      const socket = io(process.env.NEXT_PUBLIC_API_URL, {
        auth: { token },
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000
      })

      socket.emit('user_online', user._id)

      // Listen for real-time messages
      socket.on('receive_message', (messageData) => {
        setMessages(prev => [...prev, messageData])
      })

      // Listen for typing indicator
      socket.on('user_typing_indicator', ({ senderName }) => {
        setTyping(true)
      })

      socket.on('user_stop_typing', () => {
        setTyping(false)
      })

      socketRef.current = socket

      // Fetch conversations on load
      fetchConversations()
      const interval = setInterval(fetchConversations, 8000)

      return () => {
        clearInterval(interval)
        socket.disconnect()
      }
    }
  }, [user])

  useEffect(() => {
    if (selectedConversation) {
      // Fetch initial messages via REST API
      fetchMessages(selectedConversation._id)
    }
  }, [selectedConversation])

  const fetchConversations = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/messages/conversations`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setConversations(response.data.conversations || [])
    } catch (error) {
      console.error('Error fetching conversations:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchMessages = async (conversationId) => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/messages/conversation/${conversationId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setMessages(response.data.messages || [])
    } catch (error) {
      console.error('Error fetching messages:', error)
    }
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!newMessage.trim() || !selectedConversation) return

    const receiverId = selectedConversation.participants.find(p => p._id !== user._id)?._id

    setSending(true)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/messages/send/${receiverId}`,
        { content: newMessage },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      
      // Emit via Socket.IO for real-time delivery
      if (socketRef.current) {
        socketRef.current.emit('send_message', {
          conversationId: selectedConversation._id,
          receiverId,
          senderId: user._id,
          senderName: user.firstName + ' ' + user.lastName,
          senderAvatar: user.avatar,
          content: newMessage,
          timestamp: new Date()
        })
      }

      setMessages([...messages, response.data.message])
      setNewMessage('')
      
      // Stop typing indicator
      if (socketRef.current) {
        socketRef.current.emit('user_stop_typing', receiverId)
      }
    } catch (error) {
      console.error('Error sending message:', error)
      toast.error('Failed to send message')
    } finally {
      setSending(false)
    }
  }

  const handleInputChange = (e) => {
    setNewMessage(e.target.value)
    
    const receiverId = selectedConversation?.participants.find(p => p._id !== user._id)?._id
    
    // Emit typing indicator
    if (socketRef.current && receiverId) {
      socketRef.current.emit('user_typing', {
        receiverId,
        senderName: user.firstName + ' ' + user.lastName
      })

      // Clear existing timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
      }

      // Set timeout to emit stop typing after 2 seconds of no input
      typingTimeoutRef.current = setTimeout(() => {
        if (socketRef.current) {
          socketRef.current.emit('user_stop_typing', receiverId)
        }
      }, 2000)
    }
  }

  const otherUser = selectedConversation?.participants.find(p => p._id !== user._id)

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Please login to access messages</p>
      </div>
    )
  }

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading conversations...</div>
  }

  return (
    <div className="container mx-auto px-4 py-8 h-[calc(100vh-100px)] flex gap-4">
      {/* Conversations List */}
      <div className="w-80 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden bg-white dark:bg-slate-900">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">💬 Messages</h2>
        </div>

        {conversations.length === 0 ? (
          <div className="p-4 text-center text-slate-500">No conversations yet</div>
        ) : (
          <div className="overflow-y-auto h-[calc(100%-60px)]">
            {conversations.map(conversation => {
              const otherPerson = conversation.participants.find(p => p._id !== user._id)
              return (
                <button
                  key={conversation._id}
                  onClick={() => setSelectedConversation(conversation)}
                  className={`w-full px-4 py-3 text-left border-b border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition ${
                    selectedConversation?._id === conversation._id
                      ? 'bg-pink-100 dark:bg-pink-900/30 border-l-4 border-l-pink-500'
                      : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={otherPerson?.avatar || 'https://via.placeholder.com/40'}
                      alt={otherPerson?.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {otherPerson?.name}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                        {conversation.lastMessage?.content || 'No messages yet'}
                      </p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Chat Area */}
      {selectedConversation ? (
        <div className="flex-1 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden bg-white dark:bg-slate-900 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
            <img
              src={otherUser?.avatar || 'https://via.placeholder.com/40'}
              alt={otherUser?.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <Link to={`/profile/${otherUser?._id}`} className="hover:text-pink-600">
              <h3 className="font-bold text-slate-900 dark:text-white">{otherUser?.name}</h3>
            </Link>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map(message => (
              <div
                key={message._id}
                className={`flex ${message.sender._id === user._id ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    message.sender._id === user._id
                      ? 'bg-pink-500 text-white'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white'
                  }`}
                >
                  <p>{message.content}</p>
                  <p className="text-xs mt-1 opacity-70">
                    {new Date(message.createdAt).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex items-center gap-2 text-slate-500">
                <span className="text-sm italic">{otherUser?.name} is typing...</span>
                <span className="animate-bounce">.</span>
                <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>.</span>
                <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>.</span>
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200 dark:border-slate-800 flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={handleInputChange}
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <button
              type="submit"
              disabled={!newMessage.trim() || sending}
              className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 font-semibold disabled:opacity-50 transition"
            >
              Send
            </button>
          </form>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-slate-500">
          Select a conversation to start chatting
        </div>
      )}
    </div>
  )
}

export default MessagesPage

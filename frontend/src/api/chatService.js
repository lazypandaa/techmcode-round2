import api from './axios'

export const healthCheck = () => api.get('/health')

// Session management
export const createSession = (clerkId, email) =>
  api.post('/api/chat/new', { clerkId, email })

export const fetchHistory = (clerkId) =>
  api.get(`/api/chat/history/${clerkId}`)

export const fetchSession = (sessionId) =>
  api.get(`/api/chat/session/${sessionId}`)

export const deleteSession = (sessionId) =>
  api.delete(`/api/chat/session/${sessionId}`)

// Send message — persisted to MongoDB via backend
export const sendMessage = (clerkId, email, sessionId, message) =>
  api.post('/api/chat/message', { clerkId, email, sessionId, message })

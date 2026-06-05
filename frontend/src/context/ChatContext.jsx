import { createContext, useContext, useReducer, useCallback } from 'react'
import {
  createSession,
  fetchHistory,
  fetchSession,
  deleteSession as apiDeleteSession,
} from '../api/chatService'

const ChatContext = createContext()

const initialState = {
  messages: [],
  loading: false,
  error: null,
  sessionId: null,
  sessions: [],
  sessionsLoading: false,
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_MESSAGES':     return { ...state, messages: action.payload }
    case 'ADD_MESSAGE':      return { ...state, messages: [...state.messages, action.payload] }
    case 'SET_LOADING':      return { ...state, loading: action.payload }
    case 'SET_ERROR':        return { ...state, error: action.payload }
    case 'NEW_SESSION':      return { ...state, sessionId: action.sessionId, messages: action.messages, error: null }
    case 'SET_SESSIONS':     return { ...state, sessions: action.payload }
    case 'SET_SESS_LOADING': return { ...state, sessionsLoading: action.payload }
    case 'UPDATE_TITLE':
      return {
        ...state,
        sessions: state.sessions.map((s) =>
          s.sessionId === action.sessionId ? { ...s, title: action.title } : s
        ),
      }
    case 'REMOVE_SESSION':
      return {
        ...state,
        sessions: state.sessions.filter((s) => s.sessionId !== action.sessionId),
        ...(state.sessionId === action.sessionId ? { sessionId: null, messages: [] } : {}),
      }
    case 'PREPEND_SESSION':
      return { ...state, sessions: [action.payload, ...state.sessions] }
    case 'CLEAR':
      return { ...state, messages: [], error: null }
    default:
      return state
  }
}

export function ChatProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  // Load most recent session on open — shows previous chat history
  const loadPreviousSession = useCallback(async (clerkId, email) => {
    try {
      const histRes = await fetchHistory(clerkId)
      const sessions = histRes.data.sessions
      if (sessions && sessions.length > 0) {
        const latest = sessions[0]
        const full = await fetchSession(latest.sessionId)
        dispatch({
          type: 'NEW_SESSION',
          sessionId: latest.sessionId,
          messages: full.data.messages || [],
        })
      } else {
        // No history — create a fresh session
        const { data } = await createSession(clerkId, email)
        dispatch({ type: 'NEW_SESSION', sessionId: data.sessionId, messages: [] })
      }
    } catch (e) {
      dispatch({ type: 'SET_ERROR', payload: e.message })
    }
  }, [])

  // Create a brand new session (for "New Chat" button)
  const startNewSession = useCallback(async (clerkId, email) => {
    try {
      const { data } = await createSession(clerkId, email)
      dispatch({ type: 'NEW_SESSION', sessionId: data.sessionId, messages: [] })
      dispatch({
        type: 'PREPEND_SESSION',
        payload: { sessionId: data.sessionId, title: 'New Chat', updatedAt: new Date().toISOString() },
      })
      return data.sessionId
    } catch (e) {
      dispatch({ type: 'SET_ERROR', payload: e.message })
    }
  }, [])

  const loadHistory = useCallback(async (clerkId) => {
    dispatch({ type: 'SET_SESS_LOADING', payload: true })
    try {
      const { data } = await fetchHistory(clerkId)
      dispatch({ type: 'SET_SESSIONS', payload: data.sessions })
    } catch { /* silently fail */ }
    finally { dispatch({ type: 'SET_SESS_LOADING', payload: false }) }
  }, [])

  const loadSession = useCallback(async (sessionId) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      const { data } = await fetchSession(sessionId)
      dispatch({ type: 'NEW_SESSION', sessionId, messages: data.messages || [] })
    } catch (e) {
      dispatch({ type: 'SET_ERROR', payload: e.message })
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }, [])

  const removeSession = useCallback(async (sessionId) => {
    await apiDeleteSession(sessionId)
    dispatch({ type: 'REMOVE_SESSION', sessionId })
  }, [])

  const addMessage  = (role, content) =>
    dispatch({ type: 'ADD_MESSAGE', payload: { role, content, timestamp: new Date().toISOString() } })
  const setLoading  = (val) => dispatch({ type: 'SET_LOADING', payload: val })
  const setError    = (msg) => dispatch({ type: 'SET_ERROR', payload: msg })
  const clearChat   = () => dispatch({ type: 'CLEAR' })
  const updateTitle = (sessionId, title) => dispatch({ type: 'UPDATE_TITLE', sessionId, title })

  return (
    <ChatContext.Provider value={{
      ...state,
      addMessage, setLoading, setError, clearChat,
      loadHistory, startNewSession, loadSession, removeSession, updateTitle, loadPreviousSession,
    }}>
      {children}
    </ChatContext.Provider>
  )
}

export const useChat = () => useContext(ChatContext)

import { useRef, useEffect } from 'react'
import { useUser } from '@clerk/clerk-react'
import { useChat } from '../context/ChatContext'
import { sendMessage } from '../api/chatService'

export function useChatActions() {
  const { addMessage, setLoading, setError, loading, sessionId, updateTitle, messages } = useChat()
  const { user } = useUser()

  // Keep a ref so the latest sessionId is always available inside async send()
  const sessionIdRef = useRef(sessionId)
  useEffect(() => { sessionIdRef.current = sessionId }, [sessionId])

  const messagesRef = useRef(messages)
  useEffect(() => { messagesRef.current = messages }, [messages])

  const send = async (text) => {
    const currentSessionId = sessionIdRef.current
    if (!text.trim() || loading || !currentSessionId) return

    const clerkId = user?.id
    const email   = user?.primaryEmailAddress?.emailAddress || ''

    addMessage('user', text)
    setLoading(true)
    setError(null)

    // Auto-title from first user message
    if (messagesRef.current.length === 0) {
      updateTitle(currentSessionId, text.slice(0, 60))
    }

    try {
      const { data } = await sendMessage(clerkId, email, currentSessionId, text)
      addMessage('assistant', data.response)
    } catch (err) {
      setError(err.message)
      addMessage('assistant', `Error: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  return { send }
}

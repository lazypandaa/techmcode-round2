import { useEffect } from 'react'
import { useAuth } from '@clerk/clerk-react'
import { setAuthToken } from '../api/axios'
import { useChat } from '../context/ChatContext'
import ChatWindow from '../components/ChatWindow'
import ChatInput from '../components/ChatInput'

export default function Assistant() {
  const { getToken } = useAuth()
  const { error, clearChat } = useChat()

  // Inject Clerk JWT into axios before any request
  useEffect(() => {
    getToken().then((token) => setAuthToken(token))
  }, [getToken])

  return (
    <div className="mx-auto flex h-[calc(100vh-10rem)] max-w-3xl flex-col rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 overflow-hidden shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <span className="text-xl">🤖</span>
          <h1 className="font-semibold">AI Assistant</h1>
        </div>
        <button
          onClick={clearChat}
          className="rounded-lg px-3 py-1 text-xs text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          Clear
        </button>
      </div>

      {/* Error banner */}
      {error && (
        <div className="bg-red-50 px-4 py-2 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
          ⚠️ {error}
        </div>
      )}

      {/* Messages */}
      <ChatWindow />

      {/* Input */}
      <ChatInput />
    </div>
  )
}

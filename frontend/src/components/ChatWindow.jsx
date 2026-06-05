import { useEffect, useRef } from 'react'
import { useChat } from '../context/ChatContext'
import LoadingSpinner from './LoadingSpinner'

function Message({ role, content, timestamp }) {
  const isUser = role === 'user'
  const time = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm ${isUser ? 'bg-primary-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
        {isUser ? '👤' : '🤖'}
      </div>

      {/* Bubble */}
      <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${isUser ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100'}`}>
        <p className="whitespace-pre-wrap break-words">{content}</p>
        <p className={`mt-1 text-xs ${isUser ? 'text-primary-100' : 'text-gray-400'}`}>{time}</p>
      </div>
    </div>
  )
}

export default function ChatWindow() {
  const { messages, loading } = useChat()
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  if (messages.length === 0 && !loading) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 text-gray-400">
        <span className="text-5xl">🤖</span>
        <p className="text-lg font-medium">How can I help you today?</p>
        <p className="text-sm">Ask me anything — I'm powered by AI.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 scrollbar-hide">
      {messages.map((msg, i) => (
        <Message key={i} {...msg} />
      ))}

      {loading && (
        <div className="flex gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-sm dark:bg-gray-700">
            🤖
          </div>
          <div className="flex items-center rounded-2xl bg-gray-100 px-4 py-3 dark:bg-gray-800">
            <LoadingSpinner size="sm" />
            <span className="ml-2 text-sm text-gray-500">Thinking…</span>
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  )
}

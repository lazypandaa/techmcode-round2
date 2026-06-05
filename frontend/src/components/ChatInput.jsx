import { useState } from 'react'
import { useChat } from '../context/ChatContext'
import { useChatActions } from '../hooks/useChat'

export default function ChatInput({ compact = false }) {
  const [text, setText] = useState('')
  const { loading } = useChat()
  const { send } = useChatActions()

  const handleSend = async () => {
    if (!text.trim()) return
    const msg = text
    setText('')
    await send(msg)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className={`border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 ${compact ? 'p-2' : 'p-4'}`}>
      <div className="flex items-end gap-2 rounded-xl border border-gray-300 bg-gray-50 px-3 py-2 dark:border-gray-700 dark:bg-gray-800 focus-within:ring-2 focus-within:ring-primary-500">
        <textarea
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Type a message…"
          disabled={loading}
          className="flex-1 resize-none bg-transparent text-sm outline-none placeholder:text-gray-400 dark:text-gray-100 max-h-24"
        />
        <button
          onClick={handleSend}
          disabled={loading || !text.trim()}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-600 text-white disabled:opacity-40 hover:bg-primary-700 transition-colors"
          aria-label="Send message"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>
      {!compact && (
        <p className="mt-1 text-center text-xs text-gray-400">AI can make mistakes. Verify important info.</p>
      )}
    </div>
  )
}

import { useChat } from '../context/ChatContext'
import LoadingSpinner from './LoadingSpinner'

export default function ChatHistory({ onSelectSession }) {
  const {
    sessions, sessionsLoading, sessionId,
    loadSession, removeSession,
  } = useChat()

  const handleSelect = async (sid) => {
    if (sid === sessionId) return
    await loadSession(sid)
    onSelectSession?.()
  }

  const handleDelete = async (e, sid) => {
    e.stopPropagation()
    await removeSession(sid)
  }

  if (sessionsLoading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <LoadingSpinner size="sm" />
      </div>
    )
  }

  if (sessions.length === 0) {
    return (
      <p className="px-3 py-4 text-xs text-gray-400 text-center">
        No previous chats
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-0.5 overflow-y-auto flex-1 px-2">
      {sessions.map((s) => (
        <li
          key={s.sessionId}
          onClick={() => handleSelect(s.sessionId)}
          className={`group flex items-center justify-between gap-2 rounded-lg px-3 py-2 cursor-pointer text-sm transition-colors ${
            s.sessionId === sessionId
              ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
              : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-base shrink-0">💬</span>
            <span className="truncate">{s.title || 'New Chat'}</span>
          </div>
          <button
            onClick={(e) => handleDelete(e, s.sessionId)}
            className="shrink-0 opacity-0 group-hover:opacity-100 rounded p-0.5 text-gray-400 hover:text-red-500 transition-all"
            title="Delete"
          >
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </li>
      ))}
    </ul>
  )
}

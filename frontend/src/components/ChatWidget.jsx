import { useState, useEffect } from 'react'
import { useAuth, useUser } from '@clerk/clerk-react'
import { setAuthToken } from '../api/axios'
import { useChat } from '../context/ChatContext'
import ChatWindow from './ChatWindow'
import ChatInput from './ChatInput'

export default function ChatWidget() {
  const [open, setOpen]             = useState(false)
  const [fullscreen, setFullscreen] = useState(false)

  const { isSignedIn, getToken } = useAuth()
  const { user }                 = useUser()
  const { error, startNewSession, loadHistory, sessionId, loadPreviousSession } = useChat()

  // Inject Clerk token
  useEffect(() => {
    if (isSignedIn) getToken().then(setAuthToken)
  }, [isSignedIn, getToken])

  // On open: load most recent session with its messages, don't create new one
  useEffect(() => {
    if (!open || !user) return
    const clerkId = user.id
    const email   = user.primaryEmailAddress?.emailAddress || ''
    loadPreviousSession(clerkId, email)
  }, [open])

  if (!isSignedIn) return null

  return (
    <>
      {/* Floating button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary-600 text-2xl shadow-lg hover:bg-primary-700 transition-all hover:scale-110 active:scale-95"
          aria-label="Open AI Assistant"
        >
          🤖
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div className={`fixed z-50 flex flex-col bg-white dark:bg-gray-900 shadow-2xl transition-all duration-300 overflow-hidden ${
          fullscreen
            ? 'inset-0 rounded-none'
            : 'bottom-6 right-6 w-[360px] h-[520px] rounded-2xl border border-gray-200 dark:border-gray-700'
        }`}>

          {/* Header */}
          <div className={`flex items-center justify-between px-4 py-3 bg-primary-600 text-white ${fullscreen ? '' : 'rounded-t-2xl'}`}>
            <div className="flex items-center gap-2">
              <span className="text-lg">🤖</span>
              <span className="font-semibold text-sm">AI Assistant</span>
              <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
            </div>

            <div className="flex items-center gap-1">
              {/* Fullscreen toggle */}
              <button
                onClick={() => setFullscreen((f) => !f)}
                className="rounded-lg p-1.5 text-white/70 hover:bg-white/20 transition-colors"
                title={fullscreen ? 'Minimize' : 'Fullscreen'}
              >
                {fullscreen ? (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9V4.5M9 9H4.5M9 15v4.5M9 15H4.5M15 9h4.5M15 9V4.5M15 15h4.5M15 15v4.5" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
                  </svg>
                )}
              </button>

              {/* Close */}
              <button
                onClick={() => { setOpen(false); setFullscreen(false) }}
                className="rounded-lg p-1.5 text-white/70 hover:bg-white/20 transition-colors"
                title="Close"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Error banner */}
          {error && (
            <div className="bg-red-50 px-3 py-1.5 text-xs text-red-600 dark:bg-red-900/20 dark:text-red-400">
              ⚠️ {error}
            </div>
          )}

          {/* Messages — scroll up to see history */}
          <ChatWindow />

          {/* Input */}
          <ChatInput compact />
        </div>
      )}
    </>
  )
}

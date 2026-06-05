import { Link } from 'react-router-dom'
import { SignedIn, SignedOut } from '@clerk/clerk-react'

const features = [
  { icon: '🤖', title: 'AI Assistant', desc: 'Chat with a powerful AI backed by your FastAPI backend.' },
  { icon: '🔐', title: 'Secure Auth', desc: 'Clerk-powered authentication with protected routes.' },
  { icon: '📊', title: 'Dashboard', desc: 'Monitor your system and user activity at a glance.' },
  { icon: '⚡', title: 'Fast Stack', desc: 'React + Vite frontend connected to a FastAPI backend.' },
]

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl space-y-16">
      {/* Hero */}
      <section className="space-y-6 text-center pt-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-600 dark:bg-primary-900/30">
          🚀 Production-Ready AI Platform
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Your AI Assistant,{' '}
          <span className="text-primary-600">Supercharged</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-gray-500 dark:text-gray-400">
          A full-stack AI assistant built on React + FastAPI. Authenticate securely, chat intelligently, and manage everything in one place.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <SignedIn>
            <Link
              to="/assistant"
              className="rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white hover:bg-primary-700 transition-colors"
            >
              Open Assistant →
            </Link>
            <Link
              to="/dashboard"
              className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
            >
              View Dashboard
            </Link>
          </SignedIn>
          <SignedOut>
            <Link
              to="/sign-up"
              className="rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white hover:bg-primary-700 transition-colors"
            >
              Get Started Free
            </Link>
            <Link
              to="/sign-in"
              className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
            >
              Sign In
            </Link>
          </SignedOut>
        </div>
      </section>

      {/* Features */}
      <section>
        <h2 className="mb-6 text-center text-xl font-semibold text-gray-700 dark:text-gray-300">
          Everything you need
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="mb-2 text-2xl">{f.icon}</div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

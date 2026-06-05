import { NavLink, Link } from 'react-router-dom'
import { SignedIn, SignedOut, UserButton } from '@clerk/clerk-react'
import { useTheme } from '../context/ThemeContext'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard', auth: true },
  { to: '/assistant', label: 'AI Assistant', auth: true },
  { to: '/settings', label: 'Settings' },
]

export default function Navbar() {
  const { dark, toggle } = useTheme()

  return (
    <nav className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6 dark:border-gray-800 dark:bg-gray-900">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 font-bold text-primary-600 text-lg shrink-0">
        🤖 AI Assistant
      </Link>

      {/* Nav links — center */}
      <div className="hidden md:flex items-center gap-1">
        {navItems.map((item) =>
          item.auth ? (
            <SignedIn key={item.to}>
              <NavItem to={item.to} label={item.label} />
            </SignedIn>
          ) : (
            <NavItem key={item.to} to={item.to} label={item.label} />
          )
        )}
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggle}
          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
          aria-label="Toggle theme"
        >
          {dark ? '☀️' : '🌙'}
        </button>

        <SignedIn>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `hidden sm:block text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${
                isActive ? 'text-primary-600' : 'text-gray-600 hover:text-primary-600 dark:text-gray-300'
              }`
            }
          >
            Profile
          </NavLink>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>

        <SignedOut>
          <Link
            to="/sign-in"
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
          >
            Sign In
          </Link>
          <Link
            to="/sign-up"
            className="rounded-lg bg-primary-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-primary-700 transition-colors"
          >
            Sign Up
          </Link>
        </SignedOut>
      </div>
    </nav>
  )
}

function NavItem({ to, label }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
          isActive
            ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400'
            : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
        }`
      }
    >
      {label}
    </NavLink>
  )
}

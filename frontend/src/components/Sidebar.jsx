import { NavLink } from 'react-router-dom'
import { SignedIn } from '@clerk/clerk-react'

const navItems = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/dashboard', label: 'Dashboard', icon: '📊', auth: true },
  { to: '/assistant', label: 'AI Assistant', icon: '🤖', auth: true },
  { to: '/profile', label: 'Profile', icon: '👤', auth: true },
  { to: '/settings', label: 'Settings', icon: '⚙️' },
]

function NavItem({ to, label, icon }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
          isActive
            ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400'
            : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
        }`
      }
    >
      <span>{icon}</span>
      <span>{label}</span>
    </NavLink>
  )
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white pt-16 transition-transform dark:border-gray-800 dark:bg-gray-900 md:translate-x-0 md:static md:z-auto md:pt-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-1 flex-col gap-1 overflow-y-auto p-4">
          {navItems.map((item) =>
            item.auth ? (
              <SignedIn key={item.to}>
                <NavItem {...item} />
              </SignedIn>
            ) : (
              <NavItem key={item.to} {...item} />
            )
          )}
        </div>

        <div className="border-t border-gray-200 p-4 dark:border-gray-800">
          <p className="text-xs text-gray-400">AI Assistant v1.0</p>
        </div>
      </aside>
    </>
  )
}

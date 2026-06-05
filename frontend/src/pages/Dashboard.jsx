import { useEffect, useState } from 'react'
import { useUser } from '@clerk/clerk-react'
import { healthCheck } from '../api/chatService'
import LoadingSpinner from '../components/LoadingSpinner'

function StatusCard({ label, value, icon, color }) {
  return (
    <div className={`rounded-xl border bg-white p-5 dark:bg-gray-900 dark:border-gray-800 border-gray-200`}>
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
        <span className="text-xl">{icon}</span>
      </div>
      <p className={`mt-2 text-2xl font-bold ${color}`}>{value}</p>
    </div>
  )
}

export default function Dashboard() {
  const { user } = useUser()
  const [health, setHealth] = useState(null)
  const [healthLoading, setHealthLoading] = useState(true)

  useEffect(() => {
    healthCheck()
      .then(({ data }) => setHealth(data))
      .catch(() => setHealth({ status: 'unreachable' }))
      .finally(() => setHealthLoading(false))
  }, [])

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Welcome */}
      <div className="flex items-center gap-4">
        {user?.imageUrl && (
          <img src={user.imageUrl} alt="avatar" className="h-14 w-14 rounded-full" />
        )}
        <div>
          <h1 className="text-2xl font-bold">Welcome back, {user?.firstName || 'there'} 👋</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{user?.primaryEmailAddress?.emailAddress}</p>
        </div>
      </div>

      {/* Status cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatusCard label="Auth Status" value="Active" icon="🔐" color="text-green-500" />
        <StatusCard
          label="Backend"
          value={healthLoading ? '…' : health?.status || 'Unknown'}
          icon="⚡"
          color={health?.status === 'ok' ? 'text-green-500' : 'text-red-500'}
        />
        <StatusCard label="Provider" value="Clerk" icon="🏢" color="text-primary-600" />
        <StatusCard label="Role" value={user?.publicMetadata?.role || 'User'} icon="👤" color="text-gray-700 dark:text-gray-300" />
      </div>

      {/* User details */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <h2 className="mb-4 font-semibold">Account Details</h2>
        <dl className="grid gap-3 sm:grid-cols-2 text-sm">
          {[
            ['Full Name', user?.fullName],
            ['Username', user?.username || '—'],
            ['Email', user?.primaryEmailAddress?.emailAddress],
            ['User ID', user?.id],
            ['Created', user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'],
            ['Last Sign In', user?.lastSignInAt ? new Date(user.lastSignInAt).toLocaleString() : '—'],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-col gap-0.5">
              <dt className="text-xs font-medium text-gray-400">{k}</dt>
              <dd className="truncate font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

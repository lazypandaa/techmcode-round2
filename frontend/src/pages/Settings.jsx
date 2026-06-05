const settings = [
  { label: 'API URL', value: import.meta.env.VITE_API_URL || 'http://localhost:8000', desc: 'Backend FastAPI base URL' },
  { label: 'Clerk Key', value: import.meta.env.VITE_CLERK_PUBLISHABLE_KEY ? '••••••' + import.meta.env.VITE_CLERK_PUBLISHABLE_KEY.slice(-6) : 'Not set', desc: 'Clerk publishable key (masked)' },
  { label: 'Environment', value: import.meta.env.MODE, desc: 'Vite build mode' },
]

export default function Settings() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">System and environment configuration</p>
      </div>

      {/* Environment */}
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="border-b border-gray-200 px-5 py-3 dark:border-gray-800">
          <h2 className="font-semibold">Environment</h2>
        </div>
        <ul className="divide-y divide-gray-100 dark:divide-gray-800">
          {settings.map(({ label, value, desc }) => (
            <li key={label} className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-sm font-medium">{label}</p>
                <p className="text-xs text-gray-400">{desc}</p>
              </div>
              <code className="rounded bg-gray-100 px-2 py-1 text-xs dark:bg-gray-800">{value}</code>
            </li>
          ))}
        </ul>
      </div>

      {/* Placeholder sections */}
      <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center text-sm text-gray-400 dark:border-gray-700 dark:bg-gray-900">
        🔧 Additional settings coming soon — AI model selection, theme preferences, notification controls.
      </div>
    </div>
  )
}

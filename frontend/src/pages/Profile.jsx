import { UserProfile } from '@clerk/clerk-react'

export default function Profile() {
  return (
    <div className="flex justify-center">
      <UserProfile
        appearance={{
          elements: {
            card: 'shadow-none border border-gray-200 dark:border-gray-800',
          },
        }}
      />
    </div>
  )
}

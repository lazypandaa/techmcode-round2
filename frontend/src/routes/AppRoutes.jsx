import { Routes, Route } from 'react-router-dom'
import { SignIn, SignUp } from '@clerk/clerk-react'
import MainLayout from '../layouts/MainLayout'
import ProtectedRoute from '../components/ProtectedRoute'
import Home from '../pages/Home'
import Dashboard from '../pages/Dashboard'
import Assistant from '../pages/Assistant'
import Profile from '../pages/Profile'
import Settings from '../pages/Settings'

export default function AppRoutes() {
  return (
    <Routes>
      {/* Clerk hosted auth pages */}
      <Route
        path="/sign-in/*"
        element={
          <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
            <SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" />
          </div>
        }
      />
      <Route
        path="/sign-up/*"
        element={
          <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
            <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" />
          </div>
        }
      />

      {/* App routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/settings" element={<Settings />} />

        {/* Protected */}
        <Route
          path="/dashboard"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />
        <Route
          path="/assistant"
          element={<ProtectedRoute><Assistant /></ProtectedRoute>}
        />
        <Route
          path="/profile"
          element={<ProtectedRoute><Profile /></ProtectedRoute>}
        />
      </Route>
    </Routes>
  )
}

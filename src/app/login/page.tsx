'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client'
import { getLocalSessions, getLocalSettings, clearLocalSessions } from '@/lib/localStore'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const supabaseConfigured = isSupabaseConfigured()

  const migrateLocalData = async (userId: string) => {
    const supabase = createClient()
    if (!supabase) return

    const localSessions = getLocalSessions()
    const localSettings = getLocalSettings()

    if (localSessions.length > 0) {
      // Migrate sessions
      const sessionsToInsert = localSessions.map(s => ({
        ...s,
        user_id: userId,
      }))

      // Insert in batches to avoid conflicts
      for (const session of sessionsToInsert) {
        await supabase.from('sessions').upsert(session, {
          onConflict: 'id',
        })
      }

      // Clear local sessions after successful migration
      clearLocalSessions()
    }

    // Migrate settings
    await supabase.from('user_settings').upsert({
      user_id: userId,
      preferred_moments: localSettings.preferred_moments,
      preferred_style: localSettings.preferred_style,
      zero_analytics: localSettings.zero_analytics,
    }, {
      onConflict: 'user_id',
    })
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    const supabase = createClient()
    if (!supabase) {
      setError('Authentication is not configured')
      setIsLoading(false)
      return
    }

    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (authError) {
      setError(authError.message)
      setIsLoading(false)
      return
    }

    if (data.user) {
      await migrateLocalData(data.user.id)
      router.push('/app')
    }

    setIsLoading(false)
  }

  if (!supabaseConfigured) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <Card variant="elevated" className="max-w-md w-full text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="text-xl font-semibold text-gray-900 mb-2">
            Authentication Not Available
          </h1>
          <p className="text-gray-500 mb-6">
            User accounts are not yet configured. You can still use the app anonymously.
          </p>
          <Link href="/app">
            <Button className="w-full">Continue Without Account</Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <Card variant="elevated" className="max-w-md w-full">
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold">M</span>
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
          <p className="text-gray-500 mt-1">Sign in to sync your progress</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="••••••••"
            />
          </div>

          <Button type="submit" isLoading={isLoading} className="w-full">
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="text-indigo-600 hover:text-indigo-700 font-medium">
            Sign up
          </Link>
        </div>

        <div className="mt-4 text-center">
          <Link href="/app" className="text-sm text-gray-400 hover:text-gray-600">
            Continue without account
          </Link>
        </div>
      </Card>
    </div>
  )
}

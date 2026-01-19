'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/Button'
import { ExerciseCard } from '@/components/ExerciseCard'
import { PaywallModal } from '@/components/PaywallModal'
import { getAllExercises } from '@/lib/exercises'
import { createClient } from '@/lib/supabase/client'

export default function LibraryPage() {
  const [showPaywall, setShowPaywall] = useState(false)
  const [isPro, setIsPro] = useState(false)
  const [user, setUser] = useState<{ id: string } | null>(null)

  const exercises = getAllExercises()
  const freeExercises = exercises.filter(e => !e.isPro)
  const proExercises = exercises.filter(e => e.isPro)

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient()
      if (!supabase) return

      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUser({ id: user.id })

        const { data: sub } = await supabase
          .from('subscriptions')
          .select('plan, status')
          .eq('user_id', user.id)
          .single()

        if (sub && sub.plan === 'pro' && sub.status === 'active') {
          setIsPro(true)
        }
      }
    }

    checkAuth()
  }, [])

  const handleSelectExercise = () => {
    // In library view, just redirect to app to start session
    window.location.href = '/app'
  }

  const handleUpgrade = () => {
    setShowPaywall(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-40">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link href="/app" className="flex items-center gap-2">
            <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="font-medium text-gray-900">Back</span>
          </Link>
          {user ? (
            <Link
              href="/app/account"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Account
            </Link>
          ) : (
            <Link
              href="/login"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Sign in
            </Link>
          )}
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Exercise Library</h1>

        {/* Free Exercises */}
        <section className="mb-8">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">
            Free Exercises
          </h2>
          <div className="space-y-3">
            {freeExercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                onSelect={handleSelectExercise}
              />
            ))}
          </div>
        </section>

        {/* Pro Exercises */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
              Pro Exercises
            </h2>
            {!isPro && (
              <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                Upgrade to unlock
              </span>
            )}
          </div>
          <div className="space-y-3">
            {proExercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                isLocked={!isPro}
                onSelect={handleSelectExercise}
                onUpgrade={handleUpgrade}
              />
            ))}
          </div>
        </section>

        {/* Upgrade CTA */}
        {!isPro && (
          <div className="mt-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-center text-white">
            <h3 className="font-semibold text-lg mb-2">Unlock All Exercises</h3>
            <p className="text-indigo-100 text-sm mb-4">
              Get access to the full library plus 7-day insights and therapist exports.
            </p>
            <Button
              onClick={handleUpgrade}
              className="bg-white text-indigo-600 hover:bg-gray-100"
            >
              Go Pro
            </Button>
          </div>
        )}
      </main>

      <PaywallModal
        isOpen={showPaywall}
        onClose={() => setShowPaywall(false)}
        feature="Full exercise library"
      />
    </div>
  )
}

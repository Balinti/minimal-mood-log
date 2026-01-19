'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Modal } from '@/components/Modal'
import { ScoreSlider } from '@/components/ScoreSlider'
import { ContextTagSelector } from '@/components/ContextTagSelector'
import { WhatHelpedSelector } from '@/components/WhatHelpedSelector'
import { ExercisePlayer } from '@/components/ExercisePlayer'
import { ExerciseCard } from '@/components/ExerciseCard'
import { RecapCard } from '@/components/RecapCard'
import { PaywallModal } from '@/components/PaywallModal'
import { SignupPrompt } from '@/components/SignupPrompt'
import { MeetingSuggestion } from '@/components/MeetingSuggestion'
import { MeetingManager } from '@/components/MeetingManager'
import { Disclaimer } from '@/components/Disclaimer'
import {
  LocalSession,
  getLocalSessions,
  saveLocalSession,
  getLocalSettings,
  saveLocalSettings,
  getSessionsFromLastDays,
  generateId,
} from '@/lib/localStore'
import { getFreeExercises, getExercise, Exercise } from '@/lib/exercises'
import { createClient } from '@/lib/supabase/client'

type FlowStep = 'idle' | 'context' | 'before' | 'exercise' | 'after' | 'helped' | 'done'

export default function AppPage() {
  const [flowStep, setFlowStep] = useState<FlowStep>('idle')
  const [selectedContext, setSelectedContext] = useState<string | null>(null)
  const [beforeScore, setBeforeScore] = useState(5)
  const [afterScore, setAfterScore] = useState(5)
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null)
  const [whatHelped, setWhatHelped] = useState<string[]>([])
  const [todaySessions, setTodaySessions] = useState<LocalSession[]>([])

  const [showExerciseModal, setShowExerciseModal] = useState(false)
  const [showPaywall, setShowPaywall] = useState(false)
  const [paywallFeature, setPaywallFeature] = useState('')
  const [showSignupPrompt, setShowSignupPrompt] = useState(false)
  const [showMeetingManager, setShowMeetingManager] = useState(false)

  const [user, setUser] = useState<{ id: string; email?: string } | null>(null)
  const [isPro, setIsPro] = useState(false)

  const freeExercises = getFreeExercises()

  useEffect(() => {
    // Load today's sessions
    const sessions = getSessionsFromLastDays(1)
    setTodaySessions(sessions)

    // Check auth status
    const checkAuth = async () => {
      const supabase = createClient()
      if (!supabase) return

      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUser({ id: user.id, email: user.email })

        // Check subscription status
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

  const startSession = (context?: string) => {
    if (context) {
      setSelectedContext(context)
      setFlowStep('before')
    } else {
      setFlowStep('context')
    }
    setBeforeScore(5)
    setAfterScore(5)
    setWhatHelped([])
    setSelectedExercise(null)
  }

  const handleContextSelect = (tag: string) => {
    setSelectedContext(tag)
    setFlowStep('before')
  }

  const handleBeforeSubmit = () => {
    setShowExerciseModal(true)
  }

  const handleExerciseSelect = (exercise: Exercise) => {
    setSelectedExercise(exercise)
    setShowExerciseModal(false)
    setFlowStep('exercise')
  }

  const handleExerciseComplete = () => {
    setFlowStep('after')
  }

  const handleAfterSubmit = () => {
    setFlowStep('helped')
  }

  const toggleWhatHelped = (option: string) => {
    setWhatHelped(prev =>
      prev.includes(option)
        ? prev.filter(o => o !== option)
        : [...prev, option]
    )
  }

  const handleSaveSession = async () => {
    if (!selectedContext || !selectedExercise) return

    const session: LocalSession = {
      id: generateId(),
      occurred_at: new Date().toISOString(),
      context_tag: selectedContext,
      before_score: beforeScore,
      after_score: afterScore,
      exercise_id: selectedExercise.id,
      source: 'manual',
      what_helped: whatHelped.length > 0 ? whatHelped : null,
    }

    // Save locally
    saveLocalSession(session)
    setTodaySessions(getSessionsFromLastDays(1))

    // Also save to Supabase if logged in
    if (user) {
      const supabase = createClient()
      if (supabase) {
        await supabase.from('sessions').insert({
          ...session,
          user_id: user.id,
        })
      }
    }

    setFlowStep('done')

    // Check if we should show signup prompt
    const settings = getLocalSettings()
    if (!user && !settings.has_seen_signup_prompt && settings.completed_sessions_count >= 1) {
      setTimeout(() => {
        setShowSignupPrompt(true)
      }, 1000)
    }
  }

  const handleDismissSignupPrompt = () => {
    const settings = getLocalSettings()
    settings.has_seen_signup_prompt = true
    saveLocalSettings(settings)
  }

  const handleUpgrade = (feature: string) => {
    setPaywallFeature(feature)
    setShowPaywall(true)
  }

  const resetFlow = () => {
    setFlowStep('idle')
    setSelectedContext(null)
    setSelectedExercise(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-40">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/app/library"
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              Library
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
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6">
        {/* Meeting Suggestion */}
        <MeetingSuggestion
          isPro={isPro}
          onStartSession={startSession}
          onUpgrade={() => handleUpgrade('Unlimited meeting suggestions')}
        />

        {/* Main Content based on flow step */}
        {flowStep === 'idle' && (
          <div className="space-y-6">
            {/* Panic Button */}
            <Card variant="elevated" className="text-center py-10">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                How are you feeling?
              </h1>
              <p className="text-gray-500 mb-8">
                Take a moment whenever you need it.
              </p>
              <Button
                size="lg"
                onClick={() => startSession()}
                className="px-12 py-4 text-lg"
              >
                I&apos;m spinning
              </Button>
            </Card>

            {/* Today's Recap */}
            <RecapCard sessions={todaySessions} title="Today" />

            {/* Meeting Manager Link */}
            <button
              onClick={() => setShowMeetingManager(true)}
              className="w-full flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="font-medium text-gray-900">Manage Meetings</span>
              </div>
              <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <Disclaimer />
          </div>
        )}

        {flowStep === 'context' && (
          <Card variant="elevated">
            <ContextTagSelector
              selected={selectedContext}
              onSelect={handleContextSelect}
            />
            <div className="mt-6 flex justify-between">
              <Button variant="ghost" onClick={resetFlow}>
                Cancel
              </Button>
            </div>
          </Card>
        )}

        {flowStep === 'before' && (
          <Card variant="elevated" className="space-y-6">
            <ScoreSlider
              value={beforeScore}
              onChange={setBeforeScore}
              label="How intense is your anxiety right now?"
              description="0 = completely calm, 10 = extremely intense"
            />
            <div className="flex justify-between">
              <Button variant="ghost" onClick={resetFlow}>
                Cancel
              </Button>
              <Button onClick={handleBeforeSubmit}>
                Choose Exercise
              </Button>
            </div>
          </Card>
        )}

        {flowStep === 'exercise' && selectedExercise && (
          <Card variant="elevated">
            <ExercisePlayer
              exercise={selectedExercise}
              onComplete={handleExerciseComplete}
              onCancel={resetFlow}
            />
          </Card>
        )}

        {flowStep === 'after' && (
          <Card variant="elevated" className="space-y-6">
            <ScoreSlider
              value={afterScore}
              onChange={setAfterScore}
              label="How do you feel now?"
              description="0 = completely calm, 10 = extremely intense"
            />
            <div className="flex justify-between">
              <Button variant="ghost" onClick={resetFlow}>
                Skip
              </Button>
              <Button onClick={handleAfterSubmit}>
                Continue
              </Button>
            </div>
          </Card>
        )}

        {flowStep === 'helped' && (
          <Card variant="elevated" className="space-y-6">
            <WhatHelpedSelector
              selected={whatHelped}
              onToggle={toggleWhatHelped}
            />
            <div className="flex justify-between">
              <Button variant="ghost" onClick={handleSaveSession}>
                Skip
              </Button>
              <Button onClick={handleSaveSession}>
                Save Session
              </Button>
            </div>
          </Card>
        )}

        {flowStep === 'done' && (
          <Card variant="elevated" className="text-center py-10 space-y-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Session Complete</h2>
              {beforeScore > afterScore && (
                <p className="text-green-600 mt-2">
                  Relief: {beforeScore - afterScore} points
                </p>
              )}
            </div>
            <Button onClick={resetFlow} className="w-full">
              Done
            </Button>
          </Card>
        )}
      </main>

      {/* Exercise Selection Modal */}
      <Modal
        isOpen={showExerciseModal}
        onClose={() => setShowExerciseModal(false)}
        title="Choose an Exercise"
      >
        <div className="space-y-3 max-h-[60vh] overflow-y-auto">
          {freeExercises.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              onSelect={() => handleExerciseSelect(exercise)}
            />
          ))}
          <div className="pt-2 border-t border-gray-200 mt-4">
            <p className="text-sm text-gray-500 mb-3">Want more exercises?</p>
            <Button
              variant="secondary"
              onClick={() => {
                setShowExerciseModal(false)
                handleUpgrade('Full exercise library')
              }}
              className="w-full"
            >
              Unlock Pro Library
            </Button>
          </div>
        </div>
      </Modal>

      {/* Paywall Modal */}
      <PaywallModal
        isOpen={showPaywall}
        onClose={() => setShowPaywall(false)}
        feature={paywallFeature}
      />

      {/* Signup Prompt */}
      <SignupPrompt
        isOpen={showSignupPrompt}
        onClose={() => setShowSignupPrompt(false)}
        onDismiss={handleDismissSignupPrompt}
      />

      {/* Meeting Manager */}
      <MeetingManager
        isOpen={showMeetingManager}
        onClose={() => setShowMeetingManager(false)}
      />
    </div>
  )
}

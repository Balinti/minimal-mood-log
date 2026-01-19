'use client'

import { useState, useEffect, useCallback } from 'react'
import { Exercise } from '@/lib/exercises'
import { Button } from './Button'

interface ExercisePlayerProps {
  exercise: Exercise
  onComplete: () => void
  onCancel: () => void
}

export function ExercisePlayer({ exercise, onComplete, onCancel }: ExercisePlayerProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [stepTimeRemaining, setStepTimeRemaining] = useState(exercise.steps[0].duration)
  const [isPaused, setIsPaused] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const currentStep = exercise.steps[currentStepIndex]
  const totalSteps = exercise.steps.length
  const progress = ((currentStepIndex + 1) / totalSteps) * 100

  const goToNextStep = useCallback(() => {
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex(prev => prev + 1)
      setStepTimeRemaining(exercise.steps[currentStepIndex + 1].duration)
    } else {
      setIsComplete(true)
    }
  }, [currentStepIndex, totalSteps, exercise.steps])

  useEffect(() => {
    if (isPaused || isComplete) return

    const timer = setInterval(() => {
      setStepTimeRemaining(prev => {
        if (prev <= 1) {
          goToNextStep()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isPaused, isComplete, goToNextStep])

  if (isComplete) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-6">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
          <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">Exercise Complete</h3>
          <p className="text-gray-500 mt-2">Take a moment to notice how you feel now.</p>
        </div>
        <Button onClick={onComplete} size="lg">
          Continue
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-[400px]">
      {/* Progress bar */}
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-600 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Step counter */}
      <div className="text-sm text-gray-500 mt-4 text-center">
        Step {currentStepIndex + 1} of {totalSteps}
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center text-center py-8 space-y-8">
        {/* Circular timer */}
        <div className="relative w-32 h-32">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="8"
            />
            <circle
              cx="64"
              cy="64"
              r="56"
              fill="none"
              stroke="#4f46e5"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${(stepTimeRemaining / currentStep.duration) * 352} 352`}
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold text-gray-900">{stepTimeRemaining}</span>
          </div>
        </div>

        {/* Instruction */}
        <p className="text-xl font-medium text-gray-900 max-w-sm">
          {currentStep.instruction}
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 pt-4">
        <Button variant="ghost" onClick={onCancel}>
          End Early
        </Button>
        <Button
          variant="secondary"
          onClick={() => setIsPaused(!isPaused)}
        >
          {isPaused ? 'Resume' : 'Pause'}
        </Button>
        <Button onClick={goToNextStep}>
          Skip
        </Button>
      </div>
    </div>
  )
}

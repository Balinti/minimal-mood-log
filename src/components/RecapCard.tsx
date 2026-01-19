'use client'

import { LocalSession } from '@/lib/localStore'
import { getExercise, CONTEXT_TAGS } from '@/lib/exercises'

interface RecapCardProps {
  sessions: LocalSession[]
  title: string
}

export function RecapCard({ sessions, title }: RecapCardProps) {
  if (sessions.length === 0) {
    return (
      <div className="bg-gray-50 rounded-xl p-6 text-center">
        <p className="text-gray-500">No sessions yet. Tap &quot;I&apos;m spinning&quot; when you need support.</p>
      </div>
    )
  }

  const avgBefore = sessions.reduce((sum, s) => sum + s.before_score, 0) / sessions.length
  const avgAfter = sessions.reduce((sum, s) => sum + s.after_score, 0) / sessions.length
  const avgDelta = avgBefore - avgAfter

  const contextCounts: Record<string, number> = {}
  const exerciseCounts: Record<string, number> = {}

  sessions.forEach(s => {
    contextCounts[s.context_tag] = (contextCounts[s.context_tag] || 0) + 1
    exerciseCounts[s.exercise_id] = (exerciseCounts[s.exercise_id] || 0) + 1
  })

  const topContext = Object.entries(contextCounts).sort((a, b) => b[1] - a[1])[0]
  const topExercise = Object.entries(exerciseCounts).sort((a, b) => b[1] - a[1])[0]

  const contextTag = CONTEXT_TAGS.find(t => t.id === topContext?.[0])
  const exercise = topExercise ? getExercise(topExercise[0]) : null

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
      <h3 className="font-semibold text-gray-900">{title}</h3>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-sm text-gray-500">Sessions</p>
          <p className="text-2xl font-bold text-gray-900">{sessions.length}</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-sm text-gray-500">Avg Relief</p>
          <p className={`text-2xl font-bold ${avgDelta > 0 ? 'text-green-600' : 'text-gray-900'}`}>
            {avgDelta > 0 ? '+' : ''}{avgDelta.toFixed(1)}
          </p>
        </div>
      </div>

      {(contextTag || exercise) && (
        <div className="pt-2 border-t border-gray-100 space-y-2">
          {contextTag && (
            <p className="text-sm text-gray-600">
              <span className="text-gray-400">Top trigger:</span>{' '}
              {contextTag.emoji} {contextTag.label}
            </p>
          )}
          {exercise && (
            <p className="text-sm text-gray-600">
              <span className="text-gray-400">Most used:</span>{' '}
              {exercise.name}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

'use client'

import { Exercise } from '@/lib/exercises'

interface ExerciseCardProps {
  exercise: Exercise
  isLocked?: boolean
  onSelect: () => void
  onUpgrade?: () => void
}

export function ExerciseCard({ exercise, isLocked, onSelect, onUpgrade }: ExerciseCardProps) {
  const durationMinutes = Math.ceil(exercise.duration / 60)

  return (
    <div
      className={`relative p-4 rounded-xl border transition-all
        ${isLocked
          ? 'border-gray-200 bg-gray-50'
          : 'border-gray-200 bg-white hover:border-indigo-300 hover:shadow-md cursor-pointer'
        }`}
      onClick={isLocked ? undefined : onSelect}
    >
      {isLocked && (
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
            PRO
          </span>
        </div>
      )}

      <h3 className={`font-semibold ${isLocked ? 'text-gray-500' : 'text-gray-900'}`}>
        {exercise.name}
      </h3>

      <p className={`text-sm mt-1 ${isLocked ? 'text-gray-400' : 'text-gray-500'}`}>
        {exercise.description}
      </p>

      <div className="flex items-center gap-4 mt-3">
        <span className="text-xs text-gray-400">
          {durationMinutes} min
        </span>
        <div className="flex gap-1">
          {exercise.tags.slice(0, 2).map(tag => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {isLocked && onUpgrade && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onUpgrade()
          }}
          className="mt-3 text-sm text-indigo-600 hover:text-indigo-700 font-medium"
        >
          Unlock with Pro
        </button>
      )}
    </div>
  )
}

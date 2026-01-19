'use client'

import { WHAT_HELPED_OPTIONS } from '@/lib/exercises'

interface WhatHelpedSelectorProps {
  selected: string[]
  onToggle: (option: string) => void
}

export function WhatHelpedSelector({ selected, onToggle }: WhatHelpedSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="block text-lg font-medium text-gray-900">
        What helped? <span className="text-sm text-gray-400 font-normal">(optional)</span>
      </label>
      <div className="flex flex-wrap gap-2">
        {WHAT_HELPED_OPTIONS.map((option) => (
          <button
            key={option}
            onClick={() => onToggle(option)}
            className={`px-3 py-2 rounded-full text-sm font-medium transition-all
              ${selected.includes(option)
                ? 'bg-indigo-100 text-indigo-700 border-2 border-indigo-300'
                : 'bg-gray-100 text-gray-600 border-2 border-transparent hover:bg-gray-200'
              }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}

'use client'

import { CONTEXT_TAGS } from '@/lib/exercises'

interface ContextTagSelectorProps {
  selected: string | null
  onSelect: (tag: string) => void
}

export function ContextTagSelector({ selected, onSelect }: ContextTagSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="block text-lg font-medium text-gray-900">
        What&apos;s happening right now?
      </label>
      <div className="grid grid-cols-2 gap-2">
        {CONTEXT_TAGS.map((tag) => (
          <button
            key={tag.id}
            onClick={() => onSelect(tag.id)}
            className={`flex items-center gap-2 p-3 rounded-xl border transition-all text-left
              ${selected === tag.id
                ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                : 'border-gray-200 bg-white hover:border-gray-300 text-gray-700'
              }`}
          >
            <span className="text-xl">{tag.emoji}</span>
            <span className="font-medium">{tag.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

'use client'

interface ScoreSliderProps {
  value: number
  onChange: (value: number) => void
  label: string
  description?: string
}

export function ScoreSlider({ value, onChange, label, description }: ScoreSliderProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-lg font-medium text-gray-900">{label}</label>
        {description && (
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        )}
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-500 w-16">Calm</span>
        <input
          type="range"
          min="0"
          max="10"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
        <span className="text-sm text-gray-500 w-16 text-right">Intense</span>
      </div>

      <div className="flex justify-between px-8">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`w-8 h-8 rounded-full text-sm font-medium transition-colors
              ${value === n
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  )
}

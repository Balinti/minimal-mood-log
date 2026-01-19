'use client'

import { useState, useEffect } from 'react'
import { LocalMeeting, getLocalMeetings, getSuggestionUsageToday, incrementSuggestionUsage } from '@/lib/localStore'
import { Button } from './Button'

interface MeetingSuggestionProps {
  isPro: boolean
  onStartSession: (context: string) => void
  onUpgrade: () => void
}

export function MeetingSuggestion({ isPro, onStartSession, onUpgrade }: MeetingSuggestionProps) {
  const [upcomingMeeting, setUpcomingMeeting] = useState<LocalMeeting | null>(null)
  const [suggestionsUsed, setSuggestionsUsed] = useState(0)
  const [dismissed, setDismissed] = useState(false)

  const maxFreeSuggestions = 2

  useEffect(() => {
    const checkMeetings = () => {
      const meetings = getLocalMeetings()
      const now = new Date()
      const tenMinutesFromNow = new Date(now.getTime() + 10 * 60 * 1000)

      const upcoming = meetings.find(m => {
        const meetingTime = new Date(m.time)
        return meetingTime > now && meetingTime <= tenMinutesFromNow
      })

      setUpcomingMeeting(upcoming || null)
      setSuggestionsUsed(getSuggestionUsageToday())
    }

    checkMeetings()
    const interval = setInterval(checkMeetings, 60000) // Check every minute

    return () => clearInterval(interval)
  }, [])

  if (!upcomingMeeting || dismissed) return null

  const canUseSuggestion = isPro || suggestionsUsed < maxFreeSuggestions

  const handleUseSuggestion = () => {
    if (!canUseSuggestion) {
      onUpgrade()
      return
    }

    incrementSuggestionUsage()
    setSuggestionsUsed(prev => prev + 1)
    onStartSession('pre-meeting')
    setDismissed(true)
  }

  return (
    <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 mb-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <p className="font-medium text-indigo-900">
              Meeting in {Math.ceil((new Date(upcomingMeeting.time).getTime() - Date.now()) / 60000)} minutes
            </p>
            <p className="text-sm text-indigo-700">{upcomingMeeting.label}</p>
          </div>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="text-indigo-400 hover:text-indigo-600"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <Button size="sm" onClick={handleUseSuggestion}>
          Quick calm-down
        </Button>
        {!isPro && (
          <span className="text-xs text-indigo-600">
            {maxFreeSuggestions - suggestionsUsed} free left today
          </span>
        )}
      </div>
    </div>
  )
}

'use client'

export interface LocalSession {
  id: string
  occurred_at: string
  context_tag: string
  before_score: number
  after_score: number
  exercise_id: string
  source: 'manual' | 'suggestion'
  what_helped: string[] | null
  note?: string | null
}

export interface LocalSettings {
  preferred_moments: string[]
  preferred_style: string | null
  zero_analytics: boolean
  completed_sessions_count: number
  has_seen_signup_prompt: boolean
}

export interface LocalMeeting {
  id: string
  time: string
  label: string
  category: string
}

export interface SuggestionUsage {
  date: string
  count: number
}

const SETTINGS_KEY = 'mml_settings_v1'
const SESSIONS_KEY = 'mml_sessions_v1'
const MEETINGS_KEY = 'mml_meetings_v1'
const SUGGESTIONS_KEY = 'mml_suggestions_usage_v1'

function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null
  return window.localStorage
}

// Settings
export function getLocalSettings(): LocalSettings {
  const storage = getStorage()
  if (!storage) {
    return {
      preferred_moments: [],
      preferred_style: null,
      zero_analytics: true,
      completed_sessions_count: 0,
      has_seen_signup_prompt: false,
    }
  }

  const stored = storage.getItem(SETTINGS_KEY)
  if (!stored) {
    return {
      preferred_moments: [],
      preferred_style: null,
      zero_analytics: true,
      completed_sessions_count: 0,
      has_seen_signup_prompt: false,
    }
  }

  try {
    return JSON.parse(stored)
  } catch {
    return {
      preferred_moments: [],
      preferred_style: null,
      zero_analytics: true,
      completed_sessions_count: 0,
      has_seen_signup_prompt: false,
    }
  }
}

export function saveLocalSettings(settings: LocalSettings): void {
  const storage = getStorage()
  if (!storage) return
  storage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}

// Sessions
export function getLocalSessions(): LocalSession[] {
  const storage = getStorage()
  if (!storage) return []

  const stored = storage.getItem(SESSIONS_KEY)
  if (!stored) return []

  try {
    return JSON.parse(stored)
  } catch {
    return []
  }
}

export function saveLocalSession(session: LocalSession): void {
  const storage = getStorage()
  if (!storage) return

  const sessions = getLocalSessions()
  sessions.push(session)
  storage.setItem(SESSIONS_KEY, JSON.stringify(sessions))

  // Update completed sessions count
  const settings = getLocalSettings()
  settings.completed_sessions_count = sessions.length
  saveLocalSettings(settings)
}

export function clearLocalSessions(): void {
  const storage = getStorage()
  if (!storage) return
  storage.removeItem(SESSIONS_KEY)
}

// Meetings
export function getLocalMeetings(): LocalMeeting[] {
  const storage = getStorage()
  if (!storage) return []

  const stored = storage.getItem(MEETINGS_KEY)
  if (!stored) return []

  try {
    return JSON.parse(stored)
  } catch {
    return []
  }
}

export function saveLocalMeeting(meeting: LocalMeeting): void {
  const storage = getStorage()
  if (!storage) return

  const meetings = getLocalMeetings()
  meetings.push(meeting)
  storage.setItem(MEETINGS_KEY, JSON.stringify(meetings))
}

export function deleteLocalMeeting(id: string): void {
  const storage = getStorage()
  if (!storage) return

  const meetings = getLocalMeetings().filter(m => m.id !== id)
  storage.setItem(MEETINGS_KEY, JSON.stringify(meetings))
}

// Suggestion usage tracking
export function getSuggestionUsageToday(): number {
  const storage = getStorage()
  if (!storage) return 0

  const stored = storage.getItem(SUGGESTIONS_KEY)
  if (!stored) return 0

  try {
    const usage: SuggestionUsage = JSON.parse(stored)
    const today = new Date().toISOString().split('T')[0]
    if (usage.date === today) {
      return usage.count
    }
    return 0
  } catch {
    return 0
  }
}

export function incrementSuggestionUsage(): void {
  const storage = getStorage()
  if (!storage) return

  const today = new Date().toISOString().split('T')[0]
  const currentCount = getSuggestionUsageToday()

  storage.setItem(SUGGESTIONS_KEY, JSON.stringify({
    date: today,
    count: currentCount + 1,
  }))
}

// Clear all local data
export function clearAllLocalData(): void {
  const storage = getStorage()
  if (!storage) return

  storage.removeItem(SETTINGS_KEY)
  storage.removeItem(SESSIONS_KEY)
  storage.removeItem(MEETINGS_KEY)
  storage.removeItem(SUGGESTIONS_KEY)
}

// Get sessions from last N days
export function getSessionsFromLastDays(days: number): LocalSession[] {
  const sessions = getLocalSessions()
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - days)

  return sessions.filter(s => new Date(s.occurred_at) >= cutoff)
}

// Generate unique ID
export function generateId(): string {
  return crypto.randomUUID()
}

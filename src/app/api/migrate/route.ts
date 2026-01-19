import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

interface LocalSession {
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

interface LocalSettings {
  preferred_moments: string[]
  preferred_style: string | null
  zero_analytics: boolean
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    if (!supabase) {
      return NextResponse.json(
        { error: 'Database not configured' },
        { status: 503 }
      )
    }

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json(
        { error: 'Please sign in' },
        { status: 401 }
      )
    }

    const { sessions, settings } = await request.json() as {
      sessions: LocalSession[]
      settings: LocalSettings
    }

    // Migrate sessions
    if (sessions && sessions.length > 0) {
      const sessionsToInsert = sessions.map(s => ({
        ...s,
        user_id: user.id,
      }))

      // Use upsert to avoid duplicates (based on id)
      const { error: sessionsError } = await supabase
        .from('sessions')
        .upsert(sessionsToInsert, {
          onConflict: 'id',
          ignoreDuplicates: true,
        })

      if (sessionsError) {
        console.error('Sessions migration error:', sessionsError)
      }
    }

    // Migrate settings
    if (settings) {
      const { error: settingsError } = await supabase
        .from('user_settings')
        .upsert({
          user_id: user.id,
          preferred_moments: settings.preferred_moments || [],
          preferred_style: settings.preferred_style,
          zero_analytics: settings.zero_analytics ?? true,
        }, {
          onConflict: 'user_id',
        })

      if (settingsError) {
        console.error('Settings migration error:', settingsError)
      }
    }

    // Create profile if doesn't exist
    await supabase.from('profiles').upsert({
      user_id: user.id,
      display_name: null,
    }, {
      onConflict: 'user_id',
    })

    // Create subscription record if doesn't exist
    await supabase.from('subscriptions').upsert({
      user_id: user.id,
      plan: 'free',
      status: 'inactive',
    }, {
      onConflict: 'user_id',
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Migration error:', error)
    return NextResponse.json(
      { error: 'Migration failed' },
      { status: 500 }
    )
  }
}

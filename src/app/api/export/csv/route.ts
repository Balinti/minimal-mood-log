import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateCSV, sessionsToExportFormat } from '@/lib/csv'

export async function GET() {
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

    // Check Pro status
    const { data: subscription } = await supabase
      .from('subscriptions')
      .select('plan, status')
      .eq('user_id', user.id)
      .single()

    if (!subscription || subscription.plan !== 'pro' || subscription.status !== 'active') {
      return NextResponse.json(
        { error: 'Pro subscription required for exports' },
        { status: 403 }
      )
    }

    // Fetch all user sessions
    const { data: sessions, error } = await supabase
      .from('sessions')
      .select('*')
      .eq('user_id', user.id)
      .order('occurred_at', { ascending: false })

    if (error) {
      console.error('Export error:', error)
      return NextResponse.json(
        { error: 'Failed to fetch sessions' },
        { status: 500 }
      )
    }

    const exportData = sessionsToExportFormat(sessions || [])
    const csv = generateCSV(exportData)

    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="minimal-mood-log-export-${new Date().toISOString().split('T')[0]}.csv"`,
      },
    })
  } catch (error) {
    console.error('Export error:', error)
    return NextResponse.json(
      { error: 'Export failed' },
      { status: 500 }
    )
  }
}

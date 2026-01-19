import { LocalSession } from './localStore'
import { getExercise } from './exercises'

export interface ExportSession {
  id: string
  occurred_at: string
  context_tag: string
  before_score: number
  after_score: number
  exercise_id: string
  exercise_name: string
  delta: number
  source: string
  what_helped: string | null
  note: string | null
}

export function sessionsToExportFormat(sessions: LocalSession[]): ExportSession[] {
  return sessions.map(s => {
    const exercise = getExercise(s.exercise_id)
    return {
      id: s.id,
      occurred_at: s.occurred_at,
      context_tag: s.context_tag,
      before_score: s.before_score,
      after_score: s.after_score,
      exercise_id: s.exercise_id,
      exercise_name: exercise?.name || s.exercise_id,
      delta: s.before_score - s.after_score,
      source: s.source,
      what_helped: s.what_helped?.join(', ') || null,
      note: s.note || null,
    }
  })
}

export function generateCSV(sessions: ExportSession[]): string {
  const headers = [
    'Date/Time',
    'Context',
    'Before (0-10)',
    'After (0-10)',
    'Relief',
    'Exercise',
    'Source',
    'What Helped',
    'Notes',
  ]

  const rows = sessions.map(s => [
    new Date(s.occurred_at).toLocaleString(),
    s.context_tag,
    s.before_score.toString(),
    s.after_score.toString(),
    s.delta.toString(),
    s.exercise_name,
    s.source,
    s.what_helped || '',
    s.note || '',
  ])

  const escape = (val: string) => {
    if (val.includes(',') || val.includes('"') || val.includes('\n')) {
      return `"${val.replace(/"/g, '""')}"`
    }
    return val
  }

  const csvRows = [headers, ...rows].map(row => row.map(escape).join(','))
  return csvRows.join('\n')
}

export function generatePrintHTML(sessions: ExportSession[]): string {
  const sortedSessions = [...sessions].sort(
    (a, b) => new Date(b.occurred_at).getTime() - new Date(a.occurred_at).getTime()
  )

  const totalSessions = sessions.length
  const avgDelta = sessions.length > 0
    ? (sessions.reduce((sum, s) => sum + s.delta, 0) / sessions.length).toFixed(1)
    : '0'

  const contextCounts: Record<string, number> = {}
  const exerciseCounts: Record<string, number> = {}

  sessions.forEach(s => {
    contextCounts[s.context_tag] = (contextCounts[s.context_tag] || 0) + 1
    exerciseCounts[s.exercise_name] = (exerciseCounts[s.exercise_name] || 0) + 1
  })

  const topContext = Object.entries(contextCounts).sort((a, b) => b[1] - a[1])[0]
  const topExercise = Object.entries(exerciseCounts).sort((a, b) => b[1] - a[1])[0]

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Minimal Mood Log - Export</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 20px;
      color: #1a1a1a;
    }
    h1 { font-size: 24px; margin-bottom: 10px; }
    .subtitle { color: #666; margin-bottom: 30px; }
    .summary {
      background: #f5f5f5;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 30px;
    }
    .summary-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
    }
    .summary-item label {
      display: block;
      font-size: 12px;
      color: #666;
      margin-bottom: 4px;
    }
    .summary-item value {
      display: block;
      font-size: 18px;
      font-weight: 600;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 14px;
    }
    th, td {
      padding: 10px 8px;
      text-align: left;
      border-bottom: 1px solid #eee;
    }
    th {
      font-weight: 600;
      background: #f9f9f9;
    }
    .delta-positive { color: #16a34a; }
    .delta-negative { color: #dc2626; }
    .disclaimer {
      margin-top: 40px;
      padding: 15px;
      background: #fef3c7;
      border-radius: 8px;
      font-size: 12px;
      color: #92400e;
    }
    @media print {
      body { padding: 20px; }
      .disclaimer { break-inside: avoid; }
    }
  </style>
</head>
<body>
  <h1>Minimal Mood Log</h1>
  <p class="subtitle">Anxiety Moment Sessions - Exported ${new Date().toLocaleDateString()}</p>

  <div class="summary">
    <div class="summary-grid">
      <div class="summary-item">
        <label>Total Sessions</label>
        <value>${totalSessions}</value>
      </div>
      <div class="summary-item">
        <label>Avg Relief</label>
        <value>${avgDelta} points</value>
      </div>
      <div class="summary-item">
        <label>Most Common Trigger</label>
        <value>${topContext ? topContext[0] : 'N/A'}</value>
      </div>
      <div class="summary-item">
        <label>Most Used Exercise</label>
        <value>${topExercise ? topExercise[0] : 'N/A'}</value>
      </div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Date</th>
        <th>Context</th>
        <th>Before</th>
        <th>After</th>
        <th>Relief</th>
        <th>Exercise</th>
      </tr>
    </thead>
    <tbody>
      ${sortedSessions.map(s => `
        <tr>
          <td>${new Date(s.occurred_at).toLocaleDateString()}</td>
          <td>${s.context_tag}</td>
          <td>${s.before_score}/10</td>
          <td>${s.after_score}/10</td>
          <td class="${s.delta > 0 ? 'delta-positive' : s.delta < 0 ? 'delta-negative' : ''}">${s.delta > 0 ? '+' : ''}${s.delta}</td>
          <td>${s.exercise_name}</td>
        </tr>
      `).join('')}
    </tbody>
  </table>

  <div class="disclaimer">
    <strong>Disclaimer:</strong> This data is for personal tracking and discussion with healthcare providers only.
    Minimal Mood Log is not a substitute for professional mental health treatment.
    If you're in crisis, please contact emergency services or a crisis helpline.
  </div>
</body>
</html>`
}

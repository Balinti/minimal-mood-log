'use client'

import { useState, useEffect } from 'react'
import { LocalMeeting, getLocalMeetings, saveLocalMeeting, deleteLocalMeeting, generateId } from '@/lib/localStore'
import { Button } from './Button'
import { Modal } from './Modal'

const MEETING_CATEGORIES = [
  { id: 'standup', label: 'Standup' },
  { id: 'one-on-one', label: '1:1' },
  { id: 'team', label: 'Team meeting' },
  { id: 'client', label: 'Client call' },
  { id: 'presentation', label: 'Presentation' },
  { id: 'other', label: 'Other' },
]

interface MeetingManagerProps {
  isOpen: boolean
  onClose: () => void
}

export function MeetingManager({ isOpen, onClose }: MeetingManagerProps) {
  const [meetings, setMeetings] = useState<LocalMeeting[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [newMeeting, setNewMeeting] = useState({
    time: '',
    label: '',
    category: 'other',
  })

  useEffect(() => {
    if (isOpen) {
      setMeetings(getLocalMeetings())
    }
  }, [isOpen])

  const handleAddMeeting = () => {
    if (!newMeeting.time || !newMeeting.label) return

    const meeting: LocalMeeting = {
      id: generateId(),
      time: newMeeting.time,
      label: newMeeting.label,
      category: newMeeting.category,
    }

    saveLocalMeeting(meeting)
    setMeetings(getLocalMeetings())
    setNewMeeting({ time: '', label: '', category: 'other' })
    setShowAddForm(false)
  }

  const handleDeleteMeeting = (id: string) => {
    deleteLocalMeeting(id)
    setMeetings(getLocalMeetings())
  }

  const upcomingMeetings = meetings
    .filter(m => new Date(m.time) > new Date())
    .sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime())

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Upcoming Meetings">
      <div className="space-y-4">
        <p className="text-sm text-gray-500">
          Add meetings to get pre-meeting calm-down suggestions.
        </p>

        {upcomingMeetings.length === 0 && !showAddForm && (
          <div className="text-center py-6 bg-gray-50 rounded-lg">
            <p className="text-gray-500 mb-3">No upcoming meetings</p>
            <Button size="sm" onClick={() => setShowAddForm(true)}>
              Add Meeting
            </Button>
          </div>
        )}

        {upcomingMeetings.length > 0 && (
          <div className="space-y-2">
            {upcomingMeetings.map(meeting => (
              <div
                key={meeting.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-900">{meeting.label}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(meeting.time).toLocaleString(undefined, {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <button
                  onClick={() => handleDeleteMeeting(meeting.id)}
                  className="text-gray-400 hover:text-red-500"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}

        {showAddForm ? (
          <div className="space-y-4 pt-4 border-t border-gray-200">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Meeting name
              </label>
              <input
                type="text"
                value={newMeeting.label}
                onChange={e => setNewMeeting(prev => ({ ...prev, label: e.target.value }))}
                placeholder="e.g., Weekly standup"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date &amp; Time
              </label>
              <input
                type="datetime-local"
                value={newMeeting.time}
                onChange={e => setNewMeeting(prev => ({ ...prev, time: e.target.value }))}
                min={new Date().toISOString().slice(0, 16)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                value={newMeeting.category}
                onChange={e => setNewMeeting(prev => ({ ...prev, category: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {MEETING_CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleAddMeeting} disabled={!newMeeting.time || !newMeeting.label}>
                Add Meeting
              </Button>
              <Button variant="ghost" onClick={() => setShowAddForm(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : upcomingMeetings.length > 0 ? (
          <Button variant="secondary" onClick={() => setShowAddForm(true)} className="w-full">
            Add Another Meeting
          </Button>
        ) : null}
      </div>
    </Modal>
  )
}

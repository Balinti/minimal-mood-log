'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { RecapCard } from '@/components/RecapCard'
import { PaywallModal } from '@/components/PaywallModal'
import { createClient } from '@/lib/supabase/client'
import {
  getLocalSessions,
  getSessionsFromLastDays,
  clearLocalSessions,
  clearAllLocalData,
} from '@/lib/localStore'
import type { Subscription } from '@/lib/types'

export default function AccountPage() {
  const router = useRouter()
  const [user, setUser] = useState<{ id: string; email?: string } | null>(null)
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showPaywall, setShowPaywall] = useState(false)
  const [isManagingBilling, setIsManagingBilling] = useState(false)
  const [isDeletingData, setIsDeletingData] = useState(false)

  const isPro = subscription?.plan === 'pro' && subscription?.status === 'active'
  const weekSessions = getSessionsFromLastDays(7)

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient()
      if (!supabase) {
        setIsLoading(false)
        return
      }

      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }

      setUser({ id: user.id, email: user.email })

      const { data: sub } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (sub) {
        setSubscription(sub)
      }

      setIsLoading(false)
    }

    checkAuth()
  }, [router])

  const handleSignOut = async () => {
    const supabase = createClient()
    if (supabase) {
      await supabase.auth.signOut()
    }
    router.push('/')
  }

  const handleManageBilling = async () => {
    setIsManagingBilling(true)
    try {
      const res = await fetch('/api/stripe/portal', {
        method: 'POST',
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert(data.error || 'Could not open billing portal')
      }
    } catch {
      alert('Something went wrong')
    } finally {
      setIsManagingBilling(false)
    }
  }

  const handleExportCSV = async () => {
    window.open('/api/export/csv', '_blank')
  }

  const handleExportPrint = async () => {
    window.open('/api/export/print', '_blank')
  }

  const handleDeleteCloudData = async () => {
    if (!confirm('Are you sure you want to delete all your cloud data? This cannot be undone.')) {
      return
    }

    setIsDeletingData(true)
    try {
      const supabase = createClient()
      if (!supabase || !user) return

      await supabase.from('sessions').delete().eq('user_id', user.id)
      await supabase.from('user_settings').delete().eq('user_id', user.id)

      alert('Cloud data deleted successfully')
    } catch {
      alert('Failed to delete data')
    } finally {
      setIsDeletingData(false)
    }
  }

  const handleClearLocalData = () => {
    if (!confirm('Clear all local data? This will remove sessions stored on this device.')) {
      return
    }
    clearAllLocalData()
    alert('Local data cleared')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-40">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link href="/app" className="flex items-center gap-2">
            <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="font-medium text-gray-900">Back</span>
          </Link>
          <span className="text-sm text-gray-500">{user.email}</span>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6 space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Account</h1>

        {/* Subscription Status */}
        <Card variant="bordered">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Plan</h2>
            <span className={`text-sm font-medium px-3 py-1 rounded-full ${
              isPro ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600'
            }`}>
              {isPro ? 'Pro' : 'Free'}
            </span>
          </div>

          {isPro ? (
            <div className="space-y-3">
              <p className="text-sm text-gray-500">
                Your Pro subscription is active.
                {subscription?.current_period_end && (
                  <> Renews {new Date(subscription.current_period_end).toLocaleDateString()}.</>
                )}
              </p>
              <Button
                variant="secondary"
                onClick={handleManageBilling}
                isLoading={isManagingBilling}
              >
                Manage Billing
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-gray-500">
                Upgrade to Pro for full library, 7-day insights, and exports.
              </p>
              <Button onClick={() => setShowPaywall(true)}>
                Upgrade to Pro
              </Button>
            </div>
          )}
        </Card>

        {/* 7-day recap (Pro only) */}
        {isPro && (
          <div>
            <h2 className="font-semibold text-gray-900 mb-3">7-Day Overview</h2>
            <RecapCard sessions={weekSessions} title="Last 7 Days" />
          </div>
        )}

        {/* Export (Pro only) */}
        {isPro && (
          <Card variant="bordered">
            <h2 className="font-semibold text-gray-900 mb-4">Export Data</h2>
            <p className="text-sm text-gray-500 mb-4">
              Download your session history to share with your therapist or for your own records.
            </p>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={handleExportCSV}>
                Download CSV
              </Button>
              <Button variant="secondary" onClick={handleExportPrint}>
                Print View
              </Button>
            </div>
          </Card>
        )}

        {/* Data Management */}
        <Card variant="bordered">
          <h2 className="font-semibold text-gray-900 mb-4">Data Management</h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Clear Local Data</p>
                <p className="text-sm text-gray-500">Remove sessions stored on this device</p>
              </div>
              <Button variant="ghost" onClick={handleClearLocalData}>
                Clear
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Delete Cloud Data</p>
                <p className="text-sm text-gray-500">Permanently delete all synced data</p>
              </div>
              <Button
                variant="danger"
                onClick={handleDeleteCloudData}
                isLoading={isDeletingData}
              >
                Delete
              </Button>
            </div>
          </div>
        </Card>

        {/* Sign Out */}
        <Button variant="ghost" onClick={handleSignOut} className="w-full">
          Sign Out
        </Button>

        {/* Links */}
        <div className="flex justify-center gap-6 text-sm text-gray-500 pt-4">
          <Link href="/privacy" className="hover:text-gray-700">
            Privacy
          </Link>
          <Link href="/crisis" className="hover:text-gray-700">
            Crisis Resources
          </Link>
        </div>
      </main>

      <PaywallModal
        isOpen={showPaywall}
        onClose={() => setShowPaywall(false)}
        feature="Pro features"
      />
    </div>
  )
}

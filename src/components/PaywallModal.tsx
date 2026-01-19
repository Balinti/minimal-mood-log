'use client'

import { Modal } from './Modal'
import { Button } from './Button'
import { useState } from 'react'

interface PaywallModalProps {
  isOpen: boolean
  onClose: () => void
  feature: string
}

export function PaywallModal({ isOpen, onClose, feature }: PaywallModalProps) {
  const [isLoading, setIsLoading] = useState(false)

  const monthlyPriceId = process.env.NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID
  const yearlyPriceId = process.env.NEXT_PUBLIC_STRIPE_PRO_YEARLY_PRICE_ID
  const hasPriceIds = monthlyPriceId || yearlyPriceId

  const handleUpgrade = async (interval: 'monthly' | 'yearly') => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ interval }),
      })

      const data = await res.json()

      if (data.url) {
        window.location.href = data.url
      } else if (data.error) {
        alert(data.error)
      }
    } catch {
      alert('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Upgrade to Pro">
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <p className="text-gray-600">
            <strong>{feature}</strong> is a Pro feature. Upgrade to unlock the full library and more.
          </p>
        </div>

        <div className="bg-gray-50 rounded-xl p-4 space-y-3">
          <h4 className="font-semibold text-gray-900">Pro includes:</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Full exercise library (8+ exercises)
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              7-day history &amp; insights
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Unlimited meeting suggestions
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Export for your therapist
            </li>
          </ul>
        </div>

        {hasPriceIds ? (
          <div className="flex flex-col gap-2">
            {monthlyPriceId && (
              <Button
                onClick={() => handleUpgrade('monthly')}
                isLoading={isLoading}
                className="w-full"
              >
                Go Pro - Monthly
              </Button>
            )}
            {yearlyPriceId && (
              <Button
                variant="secondary"
                onClick={() => handleUpgrade('yearly')}
                isLoading={isLoading}
                className="w-full"
              >
                Go Pro - Yearly (Save 20%)
              </Button>
            )}
          </div>
        ) : (
          <p className="text-sm text-gray-500 text-center">
            Pro subscriptions are not yet available. Check back soon!
          </p>
        )}

        <button
          onClick={onClose}
          className="w-full text-sm text-gray-500 hover:text-gray-700"
        >
          Maybe later
        </button>
      </div>
    </Modal>
  )
}

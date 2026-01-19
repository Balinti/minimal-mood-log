'use client'

import Link from 'next/link'

export function Disclaimer() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm">
      <p className="text-amber-800">
        <strong>Important:</strong> This app is for personal wellness support only.
        It is not a substitute for professional mental health treatment.
      </p>
      <p className="text-amber-700 mt-2">
        If you&apos;re in crisis, please{' '}
        <Link href="/crisis" className="underline font-medium">
          view crisis resources
        </Link>{' '}
        or call emergency services.
      </p>
    </div>
  )
}

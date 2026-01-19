'use client'

import { Modal } from './Modal'
import { Button } from './Button'
import Link from 'next/link'

interface SignupPromptProps {
  isOpen: boolean
  onClose: () => void
  onDismiss: () => void
}

export function SignupPrompt({ isOpen, onClose, onDismiss }: SignupPromptProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Save Your Progress">
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </div>
          <p className="text-gray-600">
            Great job completing a session! Create a free account to save your progress and access it anywhere.
          </p>
        </div>

        <div className="bg-gray-50 rounded-xl p-4 space-y-3">
          <h4 className="font-semibold text-gray-900">With an account you get:</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Sync sessions across devices
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Never lose your history
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Schedule meeting reminders
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <Link href="/signup" className="w-full">
            <Button className="w-full">
              Create Free Account
            </Button>
          </Link>
          <Link href="/login" className="w-full">
            <Button variant="secondary" className="w-full">
              I Already Have an Account
            </Button>
          </Link>
        </div>

        <button
          onClick={() => {
            onDismiss()
            onClose()
          }}
          className="w-full text-sm text-gray-500 hover:text-gray-700"
        >
          Continue without account
        </button>
      </div>
    </Modal>
  )
}

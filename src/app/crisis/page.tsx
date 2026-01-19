import Link from 'next/link'

export default function CrisisPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="max-w-2xl mx-auto">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
            <span className="font-semibold text-gray-900">Minimal Mood Log</span>
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
          <h1 className="text-2xl font-bold text-red-900 mb-4">
            If You&apos;re in Crisis
          </h1>
          <p className="text-red-800 mb-4">
            If you or someone you know is in immediate danger, please call emergency
            services (911 in the US) or go to your nearest emergency room.
          </p>
          <p className="text-red-800">
            Minimal Mood Log is not a crisis intervention tool and is not a
            substitute for professional mental health treatment.
          </p>
        </div>

        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Crisis Resources
        </h2>

        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-semibold text-gray-900 mb-1">
              988 Suicide &amp; Crisis Lifeline
            </h3>
            <p className="text-gray-500 text-sm mb-3">
              Free, confidential support 24/7 for people in distress
            </p>
            <a
              href="tel:988"
              className="inline-flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-700"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call or text 988
            </a>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-semibold text-gray-900 mb-1">
              Crisis Text Line
            </h3>
            <p className="text-gray-500 text-sm mb-3">
              Free crisis support via text message
            </p>
            <p className="text-indigo-600 font-medium">
              Text HOME to 741741
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-semibold text-gray-900 mb-1">
              International Association for Suicide Prevention
            </h3>
            <p className="text-gray-500 text-sm mb-3">
              Directory of crisis centers worldwide
            </p>
            <a
              href="https://www.iasp.info/resources/Crisis_Centres/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-700"
            >
              Find local resources
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-semibold text-gray-900 mb-1">
              SAMHSA National Helpline
            </h3>
            <p className="text-gray-500 text-sm mb-3">
              Treatment referral and information service (free, confidential, 24/7)
            </p>
            <a
              href="tel:1-800-662-4357"
              className="inline-flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-700"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              1-800-662-4357
            </a>
          </div>
        </div>

        <div className="mt-8 p-6 bg-gray-100 rounded-xl">
          <h3 className="font-semibold text-gray-900 mb-3">
            When to Seek Professional Help
          </h3>
          <p className="text-gray-600 mb-4">
            Consider reaching out to a mental health professional if you experience:
          </p>
          <ul className="list-disc pl-6 text-gray-600 space-y-2">
            <li>Persistent feelings of sadness, anxiety, or hopelessness</li>
            <li>Thoughts of self-harm or suicide</li>
            <li>Difficulty functioning in daily life</li>
            <li>Significant changes in sleep, appetite, or energy</li>
            <li>Withdrawal from friends, family, or activities</li>
            <li>Substance use to cope with feelings</li>
          </ul>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <Link href="/" className="text-indigo-600 hover:text-indigo-700">
            ← Back to home
          </Link>
        </div>
      </main>
    </div>
  )
}

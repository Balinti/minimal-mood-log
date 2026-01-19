import Link from 'next/link'

export default function PrivacyPage() {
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
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>

        <div className="prose prose-gray max-w-none">
          <p className="text-gray-600 mb-6">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">
            Your Privacy Matters
          </h2>
          <p className="text-gray-600 mb-4">
            Minimal Mood Log is designed with privacy as a core principle. We collect
            only what&apos;s necessary to provide the service, and we never sell your data.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">
            Data We Collect
          </h2>
          <ul className="list-disc pl-6 text-gray-600 mb-4 space-y-2">
            <li>
              <strong>Anonymous mode:</strong> All data stays on your device in localStorage.
              We have no access to it.
            </li>
            <li>
              <strong>With an account:</strong> Email address for authentication, and your
              session data (anxiety ratings, exercises used, timestamps) synced to our database.
            </li>
            <li>
              <strong>Payment:</strong> If you subscribe to Pro, Stripe handles all payment
              processing. We only receive your subscription status.
            </li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">
            What We Don&apos;t Collect
          </h2>
          <ul className="list-disc pl-6 text-gray-600 mb-4 space-y-2">
            <li>No analytics or tracking pixels</li>
            <li>No third-party cookies</li>
            <li>No advertising identifiers</li>
            <li>No location data</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">
            Data Security
          </h2>
          <p className="text-gray-600 mb-4">
            Your data is stored securely using Supabase with row-level security.
            Only you can access your own data. All connections are encrypted via HTTPS.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">
            Data Deletion
          </h2>
          <p className="text-gray-600 mb-4">
            You can delete all your data at any time from your account settings.
            For local data, use the &quot;Clear Local Data&quot; option. For cloud data,
            use &quot;Delete Cloud Data.&quot; Once deleted, your data cannot be recovered.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">
            Third-Party Services
          </h2>
          <ul className="list-disc pl-6 text-gray-600 mb-4 space-y-2">
            <li>
              <strong>Supabase:</strong> Database and authentication (
              <a href="https://supabase.com/privacy" className="text-indigo-600 hover:underline">
                privacy policy
              </a>
              )
            </li>
            <li>
              <strong>Stripe:</strong> Payment processing (
              <a href="https://stripe.com/privacy" className="text-indigo-600 hover:underline">
                privacy policy
              </a>
              )
            </li>
            <li>
              <strong>Vercel:</strong> Hosting (
              <a href="https://vercel.com/legal/privacy-policy" className="text-indigo-600 hover:underline">
                privacy policy
              </a>
              )
            </li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">
            Contact
          </h2>
          <p className="text-gray-600 mb-4">
            Questions about privacy? Contact us at privacy@minimal-mood-log.app
          </p>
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

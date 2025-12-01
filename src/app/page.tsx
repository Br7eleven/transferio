import UploadBox from '@/components/UploadBox'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <header className="absolute top-0 left-0 right-0 z-50 p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">T</span>
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">Transfer.io</span>
        </div>
        <nav className="flex items-center space-x-6">
          <Link href="/auth/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            Sign In
          </Link>
          <Link href="/auth/signup" className="text-sm font-medium px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
            Get Started
          </Link>
        </nav>
      </header>

      <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-24 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-100/50 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-gray-900 mb-6">
            Share files <span className="text-indigo-600">instantly</span>.
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed">
            Simple, fast, and secure file sharing. No account required for basic transfers.
            Just drag, drop, and share the link.
          </p>
        </div>

        <UploadBox />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center max-w-4xl mx-auto">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Lightning Fast</h3>
            <p className="text-gray-500">Optimized global network for high-speed uploads and downloads.</p>
          </div>
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Secure & Private</h3>
            <p className="text-gray-500">Files are encrypted and automatically deleted after expiry.</p>
          </div>
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-2">No Limits</h3>
            <p className="text-gray-500">Share files up to 2GB for free. Upgrade for more.</p>
          </div>
        </div>
      </main>
    </div>
  )
}

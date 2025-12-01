'use client'

import { useState } from 'react'
import { getDownloadUrl } from '@/app/download-actions'
import { Download } from 'lucide-react'

export function DownloadButton({ fileId, filename }: { fileId: string, filename: string }) {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleDownload = async () => {
        setLoading(true)
        setError(null)

        try {
            const result = await getDownloadUrl(fileId)

            if (result.error) {
                setError(result.error)
                return
            }

            if (result.url) {
                // Trigger download
                const link = document.createElement('a')
                link.href = result.url
                link.download = filename // Note: signed URLs might force content-disposition
                document.body.appendChild(link)
                link.click()
                document.body.removeChild(link)
            }
        } catch (e) {
            setError('Something went wrong')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="space-y-4">
            <button
                onClick={handleDownload}
                disabled={loading}
                className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition-all transform active:scale-[0.98] flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <Download className="h-5 w-5" />
                <span>{loading ? 'Preparing Download...' : 'Download File'}</span>
            </button>
            {error && (
                <p className="text-sm text-red-600">{error}</p>
            )}
        </div>
    )
}

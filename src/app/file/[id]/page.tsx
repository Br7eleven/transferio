import { createClient } from '@/lib/supabase-server'
import { notFound } from 'next/navigation'
import { DownloadButton } from '@/components/DownloadButton'
import { FileIcon, Clock, HardDrive } from 'lucide-react'
import Link from 'next/link'

interface Props {
    params: {
        id: string
    }
}

export async function generateMetadata({ params }: Props) {
    const supabase = await createClient()
    const { data: file } = await supabase
        .from('files')
        .select('filename, size, created_at')
        .eq('id', params.id)
        .single()

    if (!file) {
        return {
            title: 'File Not Found - Transfer.io',
        }
    }

    return {
        title: `Download ${file.filename} - Transfer.io`,
        description: `Download ${file.filename} (${(file.size / 1024 / 1024).toFixed(2)} MB) securely from Transfer.io.`,
    }
}

export default async function DownloadPage({ params }: Props) {
    const supabase = await createClient()
    const { data: file } = await supabase
        .from('files')
        .select('*')
        .eq('id', params.id)
        .single()

    if (!file) {
        notFound()
    }

    const isExpired = new Date(file.expiry) < new Date()

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="p-8 text-center">
                    <div className="mx-auto w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                        <FileIcon className="h-8 w-8 text-indigo-600" />
                    </div>

                    <h1 className="text-2xl font-bold text-gray-900 mb-2 break-all">
                        {file.filename}
                    </h1>

                    <div className="flex items-center justify-center space-x-4 text-sm text-gray-500 mb-8">
                        <div className="flex items-center">
                            <HardDrive className="h-4 w-4 mr-1" />
                            <span>{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                        </div>
                        <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            <span>{isExpired ? 'Expired' : 'Expires in 24h'}</span>
                        </div>
                    </div>

                    {isExpired ? (
                        <div className="p-4 bg-red-50 text-red-600 rounded-lg mb-6">
                            This file has expired and is no longer available.
                        </div>
                    ) : (
                        <DownloadButton fileId={file.id} filename={file.filename} />
                    )}

                    <div className="mt-8 pt-6 border-t border-gray-100">
                        <p className="text-sm text-gray-500 mb-4">
                            Ready to share your own files?
                        </p>
                        <Link
                            href="/"
                            className="text-indigo-600 font-semibold hover:text-indigo-500"
                        >
                            Send a file for free
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

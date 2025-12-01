import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import { Trash2, AlertTriangle } from 'lucide-react'

export default async function AdminDashboard() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect('/auth/login')
    }

    // TODO: Add real role check here
    // if (user.role !== 'admin') redirect('/')

    const { data: files } = await supabase
        .from('files')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50)

    const { data: stats } = await supabase
        .from('files')
        .select('size, downloads', { count: 'exact' })

    const totalFiles = stats?.length || 0
    const totalDownloads = stats?.reduce((acc, curr) => acc + (curr.downloads || 0), 0) || 0
    const totalStorage = stats?.reduce((acc, curr) => acc + (curr.size || 0), 0) || 0

    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-white shadow">
                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Admin Dashboard</h1>
                </div>
            </header>
            <main>
                <div className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
                    {/* Stats */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="px-4 py-5 sm:p-6">
                                <dt className="text-sm font-medium text-gray-500 truncate">Total Files</dt>
                                <dd className="mt-1 text-3xl font-semibold text-gray-900">{totalFiles}</dd>
                            </div>
                        </div>
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="px-4 py-5 sm:p-6">
                                <dt className="text-sm font-medium text-gray-500 truncate">Total Downloads</dt>
                                <dd className="mt-1 text-3xl font-semibold text-gray-900">{totalDownloads}</dd>
                            </div>
                        </div>
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="px-4 py-5 sm:p-6">
                                <dt className="text-sm font-medium text-gray-500 truncate">Storage Used</dt>
                                <dd className="mt-1 text-3xl font-semibold text-gray-900">{(totalStorage / 1024 / 1024).toFixed(2)} MB</dd>
                            </div>
                        </div>
                    </div>

                    {/* File List */}
                    <div className="bg-white shadow sm:rounded-lg">
                        <div className="px-4 py-5 sm:px-6">
                            <h3 className="text-lg font-medium leading-6 text-gray-900">Recent Uploads</h3>
                        </div>
                        <div className="border-t border-gray-200">
                            <ul role="list" className="divide-y divide-gray-200">
                                {files?.map((file) => (
                                    <li key={file.id} className="px-4 py-4 sm:px-6 hover:bg-gray-50">
                                        <div className="flex items-center justify-between">
                                            <div className="truncate">
                                                <div className="flex text-sm">
                                                    <p className="font-medium text-indigo-600 truncate">{file.filename}</p>
                                                    <p className="ml-1 flex-shrink-0 font-normal text-gray-500">
                                                        in {file.status}
                                                    </p>
                                                </div>
                                                <div className="mt-2 flex">
                                                    <div className="flex items-center text-sm text-gray-500">
                                                        <p>
                                                            {(file.size / 1024 / 1024).toFixed(2)} MB • {file.downloads} downloads
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="ml-5 flex-shrink-0">
                                                <button className="text-red-600 hover:text-red-900">
                                                    <Trash2 className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

'use client'

import { useState, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import { createFileMetadata, updateFileStatus } from '@/app/actions'
import { Upload, File as FileIcon, X, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useRouter } from 'next/navigation'

export default function UploadBox() {
    const [file, setFile] = useState<File | null>(null)
    const [uploading, setUploading] = useState(false)
    const [progress, setProgress] = useState(0)
    const [error, setError] = useState<string | null>(null)
    const router = useRouter()

    const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0])
            setError(null)
        }
    }, [])

    const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0])
            setError(null)
        }
    }

    const handleUpload = async () => {
        if (!file) return

        setUploading(true)
        setProgress(0)
        setError(null)

        try {
            // 1. Create metadata
            const formData = new FormData()
            formData.append('filename', file.name)
            formData.append('size', file.size.toString())
            formData.append('type', file.type)
            formData.append('expiry', '24') // Default 24h

            const { data: metadata, error: metaError } = await createFileMetadata(formData)

            if (metaError || !metadata) {
                throw new Error(metaError || 'Failed to create file record')
            }

            const filePath = `${metadata.id}/${file.name}`

            // 2. Upload to Storage
            const { error: uploadError } = await supabase.storage
                .from('files')
                .upload(filePath, file, {
                    cacheControl: '3600',
                    upsert: false,
                })

            if (uploadError) {
                throw uploadError
            }

            // 3. Update status
            const { error: updateError } = await updateFileStatus(metadata.id, filePath)

            if (updateError) {
                throw new Error('Failed to finalize upload')
            }

            // 4. Redirect to success/share page
            router.push(`/file/${metadata.id}`)

        } catch (err: any) {
            console.error(err)
            setError(err.message || 'Upload failed')
            setUploading(false)
        }
    }

    return (
        <div className="w-full max-w-xl mx-auto p-6 bg-white rounded-xl shadow-lg border border-gray-100">
            {!file ? (
                <div
                    onDrop={onDrop}
                    onDragOver={(e) => e.preventDefault()}
                    className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-indigo-500 transition-colors cursor-pointer bg-gray-50 hover:bg-indigo-50/50"
                >
                    <input
                        type="file"
                        id="file-upload"
                        className="hidden"
                        onChange={onFileSelect}
                    />
                    <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                        <div className="bg-indigo-100 p-4 rounded-full mb-4">
                            <Upload className="h-8 w-8 text-indigo-600" />
                        </div>
                        <span className="text-lg font-semibold text-gray-900">Click to upload</span>
                        <span className="text-sm text-gray-500 mt-1">or drag and drop</span>
                        <span className="text-xs text-gray-400 mt-4">Max file size 100MB (Free)</span>
                    </label>
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <div className="flex items-center space-x-4">
                            <div className="bg-indigo-100 p-2 rounded-lg">
                                <FileIcon className="h-6 w-6 text-indigo-600" />
                            </div>
                            <div>
                                <p className="font-medium text-gray-900 truncate max-w-[200px]">{file.name}</p>
                                <p className="text-sm text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                        </div>
                        {!uploading && (
                            <button
                                onClick={() => setFile(null)}
                                className="text-gray-400 hover:text-red-500 transition-colors"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        )}
                    </div>

                    {error && (
                        <div className="p-4 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                            {error}
                        </div>
                    )}

                    {uploading ? (
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm font-medium text-gray-900">
                                <span>Uploading...</span>
                                {/* Progress is not easily available with simple supabase upload, would need XHR or TUS for real progress */}
                                <span className="animate-pulse">Please wait</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-600 rounded-full animate-[loading_1s_ease-in-out_infinite] w-full origin-left scale-x-50"></div>
                            </div>
                        </div>
                    ) : (
                        <button
                            onClick={handleUpload}
                            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition-all transform active:scale-[0.98] flex items-center justify-center space-x-2"
                        >
                            <span>Transfer File</span>
                            <Upload className="h-4 w-4" />
                        </button>
                    )}
                </div>
            )}
        </div>
    )
}

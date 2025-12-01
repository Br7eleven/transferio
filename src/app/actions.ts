'use server'

import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'

export async function createFileMetadata(formData: FormData) {
    const supabase = await createClient()

    const filename = formData.get('filename') as string
    const size = parseInt(formData.get('size') as string)
    const type = formData.get('type') as string
    const expiryHours = parseInt(formData.get('expiry') as string) || 24

    // Calculate expiry date
    const expiry = new Date()
    expiry.setHours(expiry.getHours() + expiryHours)

    // Get current user (if any)
    const { data: { user } } = await supabase.auth.getUser()

    console.log('Creating file metadata for user:', user?.id || 'anonymous')
    console.log('File details:', { filename, size, type, expiry })

    const { data, error } = await supabase
        .from('files')
        .insert({
            filename,
            size,
            type,
            expiry: expiry.toISOString(),
            user_id: user?.id || null, // Null for anonymous
            path: '', // Will be updated after upload or generated here
            status: 'uploading'
        })
        .select()
        .single()

    if (error) {
        console.error('Error creating metadata:', error)
        return { error: error.message }
    }

    return { data }
}

export async function updateFileStatus(id: string, path: string) {
    const supabase = await createClient()

    const { error } = await supabase.rpc('confirm_upload', {
        file_id: id,
        file_path: path
    })

    if (error) {
        console.error('Error updating status:', error)
        return { error: error.message }
    }

    return { success: true }
}

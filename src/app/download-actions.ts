'use server'

import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'

export async function getDownloadUrl(fileId: string) {
    const supabase = await createClient()

    // 1. Get file metadata
    const { data: file, error } = await supabase
        .from('files')
        .select('*')
        .eq('id', fileId)
        .single()

    if (error || !file) {
        return { error: 'File not found' }
    }

    // 2. Check expiry
    if (new Date(file.expiry) < new Date()) {
        return { error: 'File has expired' }
    }

    // 3. Generate signed URL
    const { data, error: signError } = await supabase.storage
        .from('files')
        .createSignedUrl(`${file.id}/${file.filename}`, 3600) // 1 hour validity

    if (signError || !data?.signedUrl) {
        return { error: 'Failed to generate download link' }
    }

    const signedUrl = data.signedUrl

    // 4. Increment download count
    // Using simple update for now
    await supabase
        .from('files')
        .update({ downloads: file.downloads + 1 })
        .eq('id', fileId)

    // Log download event
    await supabase
        .from('downloads')
        .insert({
            file_id: fileId,
            ip: 'anonymous' // In real app, get IP from headers
        })

    return { url: signedUrl }
}

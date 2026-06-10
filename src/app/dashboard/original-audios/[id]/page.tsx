'use client'

import React, { useMemo, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { useOriginalAudioDetail, useUpdateOriginalAudio, useDeleteOriginalAudio } from '@/hooks/useOriginalAudio'
import { OriginalAudioDetailCard } from '@/components/dashboard/original-audio-detail-card'
import { MetadataEditor } from '@/components/dashboard/metadata-editor'
import { DeleteAudioDialog } from '@/components/dashboard/delete-audio-dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { Card } from '@/components/ui/card'
import { AlertCircle } from 'lucide-react'

export default function OriginalAudioDetailPage() {
  const params = useParams()
  const router = useRouter()
  const rawId = params?.id
  const id = Array.isArray(rawId) ? rawId[0] ?? '' : rawId ?? ''
  const { data: audio, isLoading, error } = useOriginalAudioDetail(id)
  const [editingAudio, setEditingAudio] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const updateMutation = useUpdateOriginalAudio()
  const deleteMutation = useDeleteOriginalAudio()

  const originalAudio = useMemo(() => audio ?? null, [audio])

  const handleSaveMetadata = (payload: { label?: string; filename?: string }) => {
    if (!originalAudio) return
    updateMutation.mutate(
      { originalFilename: originalAudio.original_filename, payload },
      {
        onSuccess: () => {
          toast.success('Metadata saved successfully.')
          setEditingAudio(false)
        },
        onError: () => {
          toast.error('Unable to save metadata. Please try again.')
        },
      }
    )
  }

  const handleDelete = () => {
    if (!originalAudio) return
    deleteMutation.mutate(
      { originalFilename: originalAudio.original_filename },
      {
        onSuccess: () => {
          toast.success('Original audio deleted.')
          router.push('/dashboard/original-audios')
        },
        onError: () => {
          toast.error('Unable to delete audio.')
        },
      }
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/30 to-cyan-50/30 dark:from-slate-950 dark:via-emerald-950/10 dark:to-cyan-950/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {isLoading && (
          <div className="space-y-6">
            <Skeleton className="h-14 w-1/2" />
            <Card>
              <Skeleton className="h-96" />
            </Card>
          </div>
        )}

        {error ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-3xl border border-red-200 bg-red-50 p-8 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-6 w-6" />
              <div>
                <h2 className="font-semibold">Could not load original audio</h2>
                <p className="text-sm">{String(error)}</p>
              </div>
            </div>
          </motion.div>
        ) : null}

        {originalAudio && (
          <OriginalAudioDetailCard
            audio={originalAudio}
            onEdit={() => setEditingAudio(true)}
            onDelete={() => setConfirmDelete(true)}
          />
        )}
      </div>

      {originalAudio && (
        <MetadataEditor
          audio={originalAudio}
          open={editingAudio}
          isSaving={updateMutation.isPending}
          onClose={() => setEditingAudio(false)}
          onSave={handleSaveMetadata}
        />
      )}

      {originalAudio && (
        <DeleteAudioDialog
          open={confirmDelete}
          filename={originalAudio.filename}
          onCancel={() => setConfirmDelete(false)}
          onConfirm={handleDelete}
          isDeleting={deleteMutation.isPending}
        />
      )}
    </div>
  )
}

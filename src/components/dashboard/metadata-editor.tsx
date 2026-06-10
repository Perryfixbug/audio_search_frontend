'use client'

import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { OriginalAudio, UpdateAudioPayload } from '@/types/audio'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const metadataSchema = z.object({
  label: z.string().min(2, 'Label is required'),
  filename: z.string().min(3, 'Filename is required'),
})

type MetadataFormValues = z.infer<typeof metadataSchema>

interface MetadataEditorProps {
  audio: OriginalAudio | null
  open: boolean
  isSaving?: boolean
  onClose: () => void
  onSave: (payload: UpdateAudioPayload) => void
}

export function MetadataEditor({ audio, open, isSaving = false, onClose, onSave }: MetadataEditorProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<MetadataFormValues>({
    resolver: zodResolver(metadataSchema),
    defaultValues: {
      label: audio?.label ?? '',
      filename: audio?.filename ?? '',
    },
  })

  React.useEffect(() => {
    if (audio) {
      reset({
        label: audio.label,
        filename: audio.filename,
      })
    }
  }, [audio, reset])

  const submitHandler = (values: MetadataFormValues) => {
    if (!audio) return
    onSave({ label: values.label.trim(), filename: values.filename.trim() })
  }

  if (!open || !audio) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
      <Card className="w-full max-w-2xl overflow-hidden">
        <CardHeader className="flex flex-col gap-3">
          <div>
            <CardTitle>Edit audio metadata</CardTitle>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Update the original filename and label for the selected recording.
            </p>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Label
                </label>
                <Input {...register('label')} className="mt-2" />
                {errors.label && <p className="mt-1 text-xs text-red-600">{errors.label.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Filename
                </label>
                <Input {...register('filename')} className="mt-2" />
                {errors.filename && <p className="mt-1 text-xs text-red-600">{errors.filename.message}</p>}
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-3xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-300">
              <p className="font-semibold">Note</p>
              <p>Changing the filename may affect how the file is tracked in the search index.</p>
              <p>Original segments and KDTree rebuilds will be triggered by the backend.</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <Button variant="secondary" type="button" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" isLoading={isSaving}>
                Save changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

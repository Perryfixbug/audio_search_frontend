'use client'

import React, { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ImportProgress } from './import-progress'
import { useImportOriginalAudio } from '@/hooks/useOriginalAudio'
import { getAudioValidationErrors } from '@/lib/utils'
import { UploadCloud } from 'lucide-react'

interface ImportFormValues {
  label: string
  metadata: string
}

export function ImportAudioForm() {
  const [files, setFiles] = useState<File[]>([])
  const [phase, setPhase] = useState<'idle' | 'uploading' | 'segmenting' | 'extracting' | 'indexing' | 'done'>('idle')
  const [errorMessages, setErrorMessages] = useState<string[]>([])
  const [resultCount, setResultCount] = useState<number | undefined>(undefined)

  const { register, handleSubmit, reset, watch } = useForm<ImportFormValues>({
    defaultValues: {
      label: '',
      metadata: '',
    },
  })

  const mutation = useImportOriginalAudio()

  const onDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const droppedFiles = Array.from(event.dataTransfer.files).filter((file) => file.type.startsWith('audio/'))
    setFiles((current) => [...current, ...droppedFiles])
  }

  const handleFiles = (selected: FileList | null) => {
    if (!selected) return
    setFiles((current) => [...current, ...Array.from(selected).filter((file) => file.type.startsWith('audio/'))])
  }

  const labelValue = watch('label')
  const selectedLabelText = useMemo(() => labelValue || 'General', [labelValue])

  const handleRemoveFile = (filename: string) => {
    setFiles((current) => current.filter((file) => file.name !== filename))
  }

  const onSubmit = async (data: ImportFormValues) => {
    const invalidFiles = files.flatMap((file) => getAudioValidationErrors(file))
    if (invalidFiles.length) {
      setErrorMessages(invalidFiles)
      toast.error('Please fix audio file validation errors.')
      return
    }
    if (!files.length) {
      toast.error('Choose at least one audio file to import.')
      return
    }

    setErrorMessages([])
    setPhase('uploading')

    const formData = new FormData()
    files.forEach((file) => formData.append('file', file))
    formData.append('label', data.label.trim() || selectedLabelText)
    formData.append('metadata', data.metadata.trim())

    mutation.mutate(formData, {
      onSuccess: (response) => {
        setPhase('segmenting')
        setTimeout(() => setPhase('extracting'), 600)
        setTimeout(() => setPhase('indexing'), 1200)
        setTimeout(() => {
          setPhase('done')
          setResultCount(response.imported?.length ?? (files.length || 1))
          toast.success('Audio files imported successfully.')
        }, 1800)
        reset()
        setFiles([])
      },
      onError: (error) => {
        setPhase('idle')
        toast.error('Import failed. Please try again.')
        console.error(error)
      },
    })
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Import original audio</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div
              onDragOver={(event) => event.preventDefault()}
              onDrop={onDrop}
              className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center transition hover:border-emerald-400 hover:bg-white dark:border-slate-700 dark:bg-slate-950 dark:hover:border-emerald-500"
            >
              <UploadCloud className="mx-auto h-12 w-12 text-emerald-600" />
              <p className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
                Drag and drop audio files here
              </p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Supported formats: WAV, MP3, OGG. Multiple files supported.
              </p>
              <label className="mt-4 inline-flex cursor-pointer items-center rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700">
                Browse files
                <input type="file" multiple accept="audio/*" className="sr-only" onChange={(event) => handleFiles(event.target.files)} />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Label</label>
                <Input {...register('label')} placeholder="e.g. Tropical forest call" className="mt-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Metadata (optional)</label>
                <Input {...register('metadata')} placeholder="Additional notes or taxonomy info" className="mt-2" />
              </div>
            </div>

            {errorMessages.length > 0 && (
              <div className="rounded-3xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950/20 dark:text-red-300">
                {errorMessages.map((message, index) => (
                  <p key={index}>{message}</p>
                ))}
              </div>
            )}

            <div className="space-y-3">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-100 p-4 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                  <p className="font-semibold">Files selected</p>
                  <p>{files.length} audio file{files.length !== 1 ? 's' : ''}</p>
                </div>
                <div className="rounded-3xl bg-slate-100 p-4 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                  <p className="font-semibold">Label applied</p>
                  <p>{selectedLabelText}</p>
                </div>
              </div>

              <Button type="button" onClick={handleSubmit(onSubmit)} isLoading={mutation.isPending} disabled={files.length === 0} className="w-full">
                Start import
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <ImportProgress phase={phase} resultCount={resultCount} />

          <Card className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
            <CardTitle className="text-base">Import result summary</CardTitle>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                After import, the backend will segment audio, extract features, and rebuild the KDTree for fast retrieval.
              </p>
              <div className="grid gap-3">
                <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Post-import</p>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">Original file is tracked, processed, and available in the original audio dashboard.</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Processing state</p>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">The UI shows progressive loading and the backend returns detailed import results.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

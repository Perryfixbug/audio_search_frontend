'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { useOriginalAudioList, useUpdateOriginalAudio, useDeleteOriginalAudio } from '@/hooks/useOriginalAudio'
import { OriginalAudioListParams, OriginalAudio } from '@/types/audio'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate, formatDuration } from '@/lib/utils'
import { MetadataEditor } from './metadata-editor'
import { DeleteAudioDialog } from './delete-audio-dialog'
import { ChevronRight, Pencil, Trash2 } from 'lucide-react'

export function OriginalAudioTable() {
  const [params, setParams] = useState<OriginalAudioListParams>({
    page: 1,
    limit: 12,
    search: '',
    label: '',
    bird_name: '',
    start_date: '',
    end_date: '',
    sort_by: 'created_at',
    sort_order: 'desc',
  })
  const [editingAudio, setEditingAudio] = useState<OriginalAudio | null>(null)
  const [deletingAudio, setDeletingAudio] = useState<OriginalAudio | null>(null)

  const { data, isLoading, error } = useOriginalAudioList(params)
  const updateMutation = useUpdateOriginalAudio()
  const deleteMutation = useDeleteOriginalAudio()

  const totalPages = useMemo(() => {
    return data ? Math.ceil(data.total / data.limit) : 0
  }, [data])

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setParams((current) => ({ ...current, search: event.target.value, page: 1 }))
  }

  const handleDateChange = (field: 'start_date' | 'end_date') => (event: React.ChangeEvent<HTMLInputElement>) => {
    setParams((current) => ({ ...current, [field]: event.target.value, page: 1 }))
  }

  const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const [sort_by, sort_order] = event.target.value.split(':') as [string, 'asc' | 'desc']
    setParams((current) => ({ ...current, sort_by, sort_order, page: 1 }))
  }

  const handlePageChange = (page: number) => {
    setParams((current) => ({ ...current, page }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleLimitChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setParams((current) => ({ ...current, limit: Number(event.target.value), page: 1 }))
  }

  const handleSaveMetadata = (payload: { label?: string; filename?: string }) => {
    if (!editingAudio) return
    updateMutation.mutate(
      { originalFilename: editingAudio.original_filename, payload },
      {
        onSuccess: () => {
          toast.success('Metadata updated successfully.')
          setEditingAudio(null)
        },
        onError: () => {
          toast.error('Failed to update metadata. Please try again.')
        },
      }
    )
  }

  const handleConfirmDelete = () => {
    if (!deletingAudio) return
    deleteMutation.mutate(
      { originalFilename: deletingAudio.original_filename },
      {
        onSuccess: () => {
          toast.success('Original audio deleted.')
          setDeletingAudio(null)
        },
        onError: () => {
          toast.error('Delete failed. Please try again.')
        },
      }
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">Original Audio Management</h1>
          <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Explore original audio files, track metadata, and manage dataset operations with fast filters and curated insights.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/dashboard/import">
            <Button>Import audio</Button>
          </Link>
          <Link href="/dataset">
            <Button variant="secondary">Explore dataset</Button>
          </Link>
        </div>
      </div>

      <Card className="p-6">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
          <Input placeholder="Search filename, label, or bird name" value={params.search} onChange={handleSearch} />
          <div className="grid gap-3 sm:grid-cols-2">
            <select value={`${params.sort_by}:${params.sort_order}`} onChange={handleSortChange} className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
              <option value="created_at:desc">Newest first</option>
              <option value="created_at:asc">Oldest first</option>
              <option value="duration:asc">Duration ↑</option>
              <option value="duration:desc">Duration ↓</option>
              <option value="segment_count:desc">Segments ↓</option>
            </select>
            <select value={params.limit} onChange={handleLimitChange} className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
              <option value={12}>12 / page</option>
              <option value={24}>24 / page</option>
              <option value={48}>48 / page</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 mt-4 md:grid-cols-3">
          <Input type="date" placeholder="Start date" value={params.start_date} onChange={handleDateChange('start_date')} />
          <Input type="date" placeholder="End date" value={params.end_date} onChange={handleDateChange('end_date')} />
          <Input placeholder="Filter label" value={params.label} onChange={(e) => setParams((current) => ({ ...current, label: e.target.value, page: 1 }))} />
        </div>
      </Card>

      {isLoading && (
        <div className="grid gap-4 md:grid-cols-2">
          {[...Array(4)].map((_, index) => (
            <Card key={index} className="h-60 animate-pulse" />
          ))}
        </div>
      )}

      {error ? (
        <Card className="border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40">
          <div className="p-6">Unable to load original audio list. {String(error)}</div>
        </Card>
      ) : null}

      {data && data.items.length === 0 && (
        <Card className="border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300">
          <div className="p-6">No original audios match your filters. Try a broader query or new date range.</div>
        </Card>
      )}

      {data && data.items.length > 0 && (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="grid grid-cols-12 gap-4 px-6 py-4 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            <div className="col-span-3">Filename</div>
            <div className="col-span-2 hidden xl:block">Species</div>
            <div className="col-span-1">Format</div>
            <div className="col-span-1">Duration</div>
            <div className="col-span-1">Sample rate</div>
            <div className="col-span-1">Segments</div>
            <div className="col-span-2">Created</div>
            <div className="col-span-1 text-right">Actions</div>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {data.items.map((audio, index) => (
              <motion.div
                key={audio.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                className="grid grid-cols-12 gap-4 px-6 py-4 text-sm text-slate-700 dark:text-slate-200 items-center"
              >
                <div className="col-span-3 space-y-1">
                  <p className="font-semibold text-slate-900 dark:text-slate-50 truncate">{audio.filename}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{audio.label}</p>
                </div>
                <div className="col-span-2 hidden xl:block truncate">
                  {audio.bird_info?.common_name || 'Unknown'}
                  <div className="text-xs text-slate-500 dark:text-slate-400">{audio.bird_info?.scientific_name}</div>
                </div>
                <div className="col-span-1 uppercase">{audio.format}</div>
                <div className="col-span-1">{formatDuration(audio.duration)}</div>
                <div className="col-span-1">{audio.sample_rate}Hz</div>
                <div className="col-span-1">
                  <Badge>{audio.segment_count}</Badge>
                </div>
                <div className="col-span-2 hidden xl:block">{formatDate(audio.created_at)}</div>
                <div className="col-span-1 flex items-center justify-end gap-2">
                  <Button variant="secondary" size="sm" onClick={() => setEditingAudio(audio)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setDeletingAudio(audio)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  <Link href={`/dashboard/original-audios/${audio.id}`} className="inline-flex items-center justify-center rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900">
                    View <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {data && totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-200 bg-white p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
          <div>Showing {data.items.length} of {data.total} original audios</div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => handlePageChange(params.page - 1)} disabled={params.page === 1}>
              Previous
            </Button>
            <span>Page {params.page} of {totalPages}</span>
            <Button variant="outline" size="sm" onClick={() => handlePageChange(params.page + 1)} disabled={params.page === totalPages}>
              Next
            </Button>
          </div>
        </div>
      )}

      <MetadataEditor
        audio={editingAudio}
        open={Boolean(editingAudio)}
        isSaving={updateMutation.isPending}
        onClose={() => setEditingAudio(null)}
        onSave={handleSaveMetadata}
      />
      <DeleteAudioDialog
        open={Boolean(deletingAudio)}
        filename={deletingAudio?.filename ?? ''}
        onCancel={() => setDeletingAudio(null)}
        onConfirm={handleConfirmDelete}
        isDeleting={deleteMutation.isPending}
      />
    </div>
  )
}

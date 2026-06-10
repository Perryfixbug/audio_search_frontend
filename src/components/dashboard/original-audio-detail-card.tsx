'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { OriginalAudio } from '@/types/audio'
import { AudioPlayer } from '@/components/audio/audio-player'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { formatDate, formatDuration } from '@/lib/utils'
import { ChevronLeft, Database, Music2 } from 'lucide-react'

interface OriginalAudioDetailCardProps {
  audio: OriginalAudio
  onEdit: () => void
  onDelete: () => void
}

export function OriginalAudioDetailCard({ audio, onEdit, onDelete }: OriginalAudioDetailCardProps) {
  const staticUrl = (process.env.NEXT_PUBLIC_STATIC_URL || 'http://localhost:8000').replace(/\/$/, '')
  const playerSrc = `${staticUrl}/train_audio/${encodeURIComponent(audio.label)}/${encodeURIComponent(audio.filename)}`
  const imageSrc = audio.local_image_path ? `${staticUrl}/${audio.local_image_path.replace(/^\//, '')}` : undefined

  return (
    <div className="space-y-6">
      <Link href="/dashboard/original-audios" className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors">
        <ChevronLeft className="h-4 w-4" />
        Back to original audios
      </Link>

      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white">
          <div className="grid gap-2 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <CardTitle className="text-white">{audio.filename}</CardTitle>
              <CardDescription className="text-emerald-100">Original file: {audio.original_filename}</CardDescription>
            </div>
            <div className="flex flex-col gap-2 sm:items-end">
              <Button variant="secondary" size="sm" onClick={onEdit}>
                Edit metadata
              </Button>
              <Button variant="outline" size="sm" onClick={onDelete}>
                Delete audio
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
            <div className="space-y-4">
              <div className="rounded-3xl bg-slate-100 p-4 dark:bg-slate-900">
                {imageSrc ? (
                  <div className="relative h-72 overflow-hidden rounded-3xl">
                    <Image src={imageSrc} alt={audio.bird_info?.common_name || 'Bird image'} fill className="object-cover" />
                  </div>
                ) : (
                  <div className="flex h-72 items-center justify-center rounded-3xl bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    Image unavailable
                  </div>
                )}
              </div>

              <div className="rounded-3xl bg-slate-100 p-4 dark:bg-slate-900">
                <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                  <Database className="h-4 w-4" />
                  <span>Original file data</span>
                </div>
                <div className="mt-4 grid gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <div className="flex justify-between"><span>Label</span><span>{audio.label}</span></div>
                  <div className="flex justify-between"><span>Duration</span><span>{formatDuration(audio.duration)}</span></div>
                  <div className="flex justify-between"><span>Sample rate</span><span>{audio.sample_rate} Hz</span></div>
                  <div className="flex justify-between"><span>Segments</span><span>{audio.segment_count}</span></div>
                  <div className="flex justify-between"><span>Created</span><span>{formatDate(audio.created_at)}</span></div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="rounded-3xl bg-slate-50 dark:bg-slate-900">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Music2 className="h-5 w-5 text-emerald-600" />
                    <CardTitle>Audio playback</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <AudioPlayer src={playerSrc} title={audio.filename} />
                </CardContent>
              </Card>

              <Card className="rounded-3xl bg-slate-50 dark:bg-slate-900">
                <CardHeader>
                  <CardTitle>Bird taxonomy</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white p-3 dark:bg-slate-950">
                      <p className="text-xs uppercase text-slate-500">Common name</p>
                      <p className="mt-2 font-semibold text-slate-900 dark:text-slate-100">{audio.bird_info?.common_name || 'Unknown'}</p>
                    </div>
                    <div className="rounded-2xl bg-white p-3 dark:bg-slate-950">
                      <p className="text-xs uppercase text-slate-500">Scientific name</p>
                      <p className="mt-2 italic text-slate-900 dark:text-slate-100">{audio.bird_info?.scientific_name || 'Unknown'}</p>
                    </div>
                  </div>
                  {audio.bird_info?.taxonomy && (
                    <div className="grid gap-2 rounded-3xl bg-slate-100 p-4 dark:bg-slate-800">
                      {Object.entries(audio.bird_info.taxonomy).map(([key, value]) => (
                        <div key={key} className="flex justify-between text-sm text-slate-500 dark:text-slate-400">
                          <span>{key}</span>
                          <span className="font-medium text-slate-900 dark:text-slate-100">{value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

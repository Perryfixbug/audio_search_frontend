'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useAudioDetail } from '@/hooks/useAudioList'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { AudioPlayer } from '@/components/audio/audio-player'
import { formatDate, formatDuration, getConservationStatusColor } from '@/lib/utils'
import { motion } from 'framer-motion'
import { ArrowLeft, AlertCircle } from 'lucide-react'

interface DetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default function AudioDetailPage({ params }: DetailPageProps) {
  const [audioId, setAudioId] = React.useState<string | null>(null)

  React.useEffect(() => {
    params.then((p) => setAudioId(p.id))
  }, [params])

  const { data: audio, isLoading, error } = useAudioDetail(audioId || '')

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/20 to-cyan-50/20 dark:from-slate-950 dark:via-emerald-950/5 dark:to-cyan-950/5">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Back Button */}
        <Link
          href="/dataset"
          className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dataset
        </Link>

        {/* Loading State */}
        {isLoading && (
          <div className="space-y-6">
            <Skeleton className="h-12 w-1/2" />
            <Card>
              <CardContent className="p-6">
                <Skeleton className="h-96" />
              </CardContent>
            </Card>
          </div>
        )}

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-lg border border-red-200 bg-red-50 p-6 dark:border-red-900 dark:bg-red-950/30"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-red-900 dark:text-red-100">Error</h3>
                <p className="text-sm text-red-700 dark:text-red-400">
                  Failed to load audio details. Please try again.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Content */}
        {audio && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Header */}
            <div>
              <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-50 mb-2">
                {audio.filename}
              </h1>
              <p className="text-slate-600 dark:text-slate-400">
                {audio.original_filename || 'Unknown'}
              </p>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Left Column - Bird Info */}
              {audio.bird_info && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>Bird Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {audio.bird_info.image_url && (
                        <div className="relative w-full h-48 rounded-lg overflow-hidden">
                          <Image
                            src={audio.bird_info.image_url}
                            alt={audio.bird_info.common_name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}

                      <div>
                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          Common Name
                        </p>
                        <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                          {audio.bird_info.common_name}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          Scientific Name
                        </p>
                        <p className="text-sm italic text-slate-700 dark:text-slate-300">
                          {audio.bird_info.scientific_name}
                        </p>
                      </div>

                      {audio.bird_info.conservation_status && (
                        <div>
                          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                            Conservation Status
                          </p>
                          <Badge
                            className={`${
                              getConservationStatusColor(
                                audio.bird_info.conservation_status
                              ).bg
                            } ${
                              getConservationStatusColor(
                                audio.bird_info.conservation_status
                              ).text
                            }`}
                          >
                            {audio.bird_info.conservation_status}
                          </Badge>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Center/Right Column - Audio Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="md:col-span-2 space-y-6"
              >
                {/* Audio Player */}
                <Card>
                  <CardHeader>
                    <CardTitle>Audio Player</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AudioPlayer
                      src={`${process.env.NEXT_PUBLIC_STATIC_URL}/bird_sounds_only/${audio.label}/${audio.filename}`}
                      title={audio.filename}
                    />
                  </CardContent>
                </Card>

                {/* Audio Specifications */}
                <Card>
                  <CardHeader>
                    <CardTitle>Audio Specifications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          Duration
                        </p>
                        <p className="text-lg font-medium">
                          {formatDuration(audio.duration)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          Sample Rate
                        </p>
                        <p className="text-lg font-medium">{audio.sample_rate} Hz</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          Channels
                        </p>
                        <p className="text-lg font-medium">
                          {audio.channels === 1 ? 'Mono' : audio.channels === 2 ? 'Stereo' : `${audio.channels} channels`}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          Bit Depth
                        </p>
                        <p className="text-lg font-medium">{audio.bit_depth} bits</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          Format
                        </p>
                        <p className="text-lg font-medium uppercase">{audio.format}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          File Size
                        </p>
                        <p className="text-lg font-medium">
                          {(audio.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Metadata */}
                <Card>
                  <CardHeader>
                    <CardTitle>Metadata</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400">ID:</span>
                      <span className="font-mono">{audio.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Label:</span>
                      <Badge variant="secondary">{audio.label}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Created:</span>
                      <span>{formatDate(audio.created_at)}</span>
                    </div>
                    {audio.updated_at && (
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Updated:</span>
                        <span>{formatDate(audio.updated_at)}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Taxonomy */}
                {audio.bird_info?.taxonomy && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Taxonomy</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-slate-600 dark:text-slate-400">Kingdom</p>
                          <p className="font-medium">
                            {audio.bird_info.taxonomy.kingdom}
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-600 dark:text-slate-400">Phylum</p>
                          <p className="font-medium">
                            {audio.bird_info.taxonomy.phylum}
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-600 dark:text-slate-400">Class</p>
                          <p className="font-medium">{audio.bird_info.taxonomy.class}</p>
                        </div>
                        <div>
                          <p className="text-slate-600 dark:text-slate-400">Order</p>
                          <p className="font-medium">{audio.bird_info.taxonomy.order}</p>
                        </div>
                        <div>
                          <p className="text-slate-600 dark:text-slate-400">Family</p>
                          <p className="font-medium">
                            {audio.bird_info.taxonomy.family}
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-600 dark:text-slate-400">Genus</p>
                          <p className="font-medium">{audio.bird_info.taxonomy.genus}</p>
                        </div>
                        <div>
                          <p className="text-slate-600 dark:text-slate-400">Species</p>
                          <p className="font-medium">
                            {audio.bird_info.taxonomy.species}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

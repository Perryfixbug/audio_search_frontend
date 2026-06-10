'use client'

import React from 'react'
import Image from 'next/image'
import { SearchResult } from '@/types/search'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AudioPlayer } from '@/components/audio/audio-player'
import { getConservationStatusColor, getRankBadgeColor, formatDuration } from '@/lib/utils'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

interface SearchResultsProps {
  results: SearchResult[]
  processingTime: number
  queryFile: string | null
  isLoading?: boolean
}

const formatPercent = (value: number) => {
  const percent = value <= 1 ? value * 100 : value
  return `${percent.toFixed(2)}%`
}

const formatScore = (value: number) => {
  if (value <= 1) {
    return `${(value * 100).toFixed(2)}%`
  }
  return value.toFixed(2)
}

const buildStaticUrl = (path: string | undefined) => {
  const base = (process.env.NEXT_PUBLIC_STATIC_URL || 'http://localhost:8000').replace(/\/$/, '')
  if (!path) return base
  return `${base}/${path.replace(/\\/g, '/').replace(/^\//, '')}`
}

export function SearchResults({
  results,
  processingTime,
  queryFile,
  isLoading = false,
}: SearchResultsProps) {
  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-4"
      >
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-64 rounded-xl bg-gradient-to-r from-slate-200 to-slate-100 dark:from-slate-700 dark:to-slate-600 animate-pulse"
          />
        ))}
      </motion.div>
    )
  }

  if (results.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center dark:border-slate-800 dark:bg-slate-900"
      >
        <Sparkles className="mx-auto h-12 w-12 text-slate-400 dark:text-slate-600 mb-4" />
        <p className="text-slate-600 dark:text-slate-400">
          No results found. Try uploading an audio file.
        </p>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <div className="rounded-lg bg-gradient-to-r from-emerald-50 to-cyan-50 p-4 dark:from-emerald-950/30 dark:to-cyan-950/30">
        {queryFile && (
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Query: <span className="font-semibold">{queryFile}</span>
          </p>
        )}
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Processing time: <span className="font-semibold">{processingTime}ms</span> • Found{' '}
          <span className="font-semibold">{results.length}</span> original files
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
          Top match: <span className="font-semibold">{formatPercent(results[0].best_similarity)}</span> • Aggregate score: <span className="font-semibold">{formatScore(results[0].aggregate_score)}</span>
        </p>
      </div>

      <div className="grid gap-4">
        {results.map((result, index) => {
          const imageSrc = buildStaticUrl(result.bird_info.local_image_path)
          const originalAudioSrc = buildStaticUrl(`train_audio/${encodeURIComponent(result.label)}/${encodeURIComponent(result.original_filename)}`)
          const segmentAudioSrc = result.best_matching_segment
            ? buildStaticUrl(`bird_sounds_only/${encodeURIComponent(result.label)}/${encodeURIComponent(result.best_matching_segment)}`)
            : null

          return (
            <motion.div
              key={`${result.original_filename}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className='w-full'>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <Badge className={getRankBadgeColor(result.rank)}>
                          #{result.rank}
                        </Badge>
                        <Badge variant="secondary">
                          {formatPercent(result.best_similarity)}
                        </Badge>
                        <Badge variant="default">
                          {result.matched_segments} segments
                        </Badge>
                      </div>

                      <div className="grid gap-4 lg:grid-cols-2 border-t border-slate-200 py-5 dark:border-slate-800">
                        {originalAudioSrc && (
                          <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                            <p className="text-[11px] uppercase tracking-[.2em] text-slate-500 dark:text-slate-400 mb-3">
                              Original file audio
                            </p>
                            <AudioPlayer src={originalAudioSrc} title={`Original: ${result.original_filename}`} />
                          </div>
                        )}
                        {segmentAudioSrc && (
                          <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                            <p className="text-[11px] uppercase tracking-[.2em] text-slate-500 dark:text-slate-400 mb-3">
                              Best matching segment audio
                            </p>
                            <AudioPlayer src={segmentAudioSrc} title={`Segment: ${result.best_matching_segment}`} />
                          </div>
                        )}
                      </div>

                      <div className='flex flex-row justify-between'>
                        <div>
                          <CardTitle className="text-lg">
                            {result.bird_info.common_name || result.original_filename}
                          </CardTitle>
                          <CardDescription className="text-xs mt-1 text-slate-600 dark:text-slate-400">
                            {result.bird_info.scientific_name || result.original_filename}
                          </CardDescription>
                        </div>
                        
                        <div className="rounded-3xl bg-slate-100 px-4 py-3 text-right dark:bg-slate-900">
                          <p className="text-[11px] uppercase tracking-[.25em] text-slate-500 dark:text-slate-400">
                            Aggregate score
                          </p>
                          <p className="text-xl font-semibold text-emerald-600 dark:text-emerald-400">
                            {formatScore(result.aggregate_score)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
                    <div>
                      {result.bird_info.local_image_path ? (
                        <div className="relative w-full h-52 overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-900">
                          <Image
                            src={imageSrc}
                            alt={result.bird_info.common_name || 'Bird image'}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex h-52 items-center justify-center rounded-3xl bg-slate-100 dark:bg-slate-900">
                          <span className="text-sm text-slate-500 dark:text-slate-400">
                            Image unavailable
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      {result.bird_info.summary && (
                        <div className="rounded-3xl bg-slate-50 p-4 text-sm leading-6 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                          {result.bird_info.summary}
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                          <p className="text-[11px] uppercase tracking-[.2em] text-slate-500 dark:text-slate-400">
                            Best similarity
                          </p>
                          <p className="mt-2 text-2xl font-semibold text-emerald-600 dark:text-emerald-400">
                            {formatPercent(result.best_similarity)}
                          </p>
                        </div>
                        <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                          <p className="text-[11px] uppercase tracking-[.2em] text-slate-500 dark:text-slate-400">
                            Matched segments
                          </p>
                          <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-50">
                            {result.matched_segments}
                          </p>
                        </div>
                      </div>

                      {(result.bird_info.family || result.bird_info.order || result.bird_info.genus) && (
                        <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                          <p className="text-[11px] uppercase tracking-[.2em] text-slate-500 dark:text-slate-400 mb-3">
                            Taxonomy
                          </p>
                          <div className="grid gap-2 text-sm text-slate-700 dark:text-slate-300">
                            {result.bird_info.family && (
                              <p><span className="font-semibold">Family:</span> {result.bird_info.family}</p>
                            )}
                            {result.bird_info.order && (
                              <p><span className="font-semibold">Order:</span> {result.bird_info.order}</p>
                            )}
                            {result.bird_info.genus && (
                              <p><span className="font-semibold">Genus:</span> {result.bird_info.genus}</p>
                            )}
                          </div>
                        </div>
                      )}

                      {result.bird_info.conservation_status && (
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            Conservation status
                          </span>
                          <Badge
                            variant="default"
                            className={`${
                              getConservationStatusColor(result.bird_info.conservation_status).bg
                            } ${
                              getConservationStatusColor(result.bird_info.conservation_status).text
                            }`}
                          >
                            {result.bird_info.conservation_status}
                          </Badge>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}

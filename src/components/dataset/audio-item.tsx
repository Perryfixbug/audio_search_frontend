'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AudioFile, BirdMetadata } from '@/types/audio'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate, formatDuration } from '@/lib/utils'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

interface AudioItemProps {
  audio: AudioFile & { bird_info?: BirdMetadata }
  index?: number
}

export function AudioItem({ audio, index = 0 }: AudioItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link href={`/dataset/${audio.id}`}>
        <Card className="cursor-pointer hover:shadow-lg transition-all hover:border-emerald-400 dark:hover:border-emerald-600">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <CardTitle className="text-base truncate">{audio.filename}</CardTitle>
                <CardDescription className="truncate mt-1">
                  {audio.original_filename || 'Unknown'}
                </CardDescription>
              </div>
              <ChevronRight className="h-5 w-5 text-slate-400 flex-shrink-0 ml-2" />
            </div>
          </CardHeader>

          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-slate-600 dark:text-slate-400">Duration</span>
                <p className="font-medium">{formatDuration(audio.duration)}</p>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400">Sample Rate</span>
                <p className="font-medium">{audio.sample_rate}Hz</p>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400">Format</span>
                <p className="font-medium uppercase">{audio.format}</p>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400">Date</span>
                <p className="font-medium">{formatDate(audio.created_at)}</p>
              </div>
            </div>

            {audio.bird_info && (
              <div className="flex items-center gap-2 rounded-lg bg-slate-50 p-2 dark:bg-slate-800">
                <div className="text-sm">
                  <p className="font-medium text-emerald-600 dark:text-emerald-400">
                    {audio.bird_info.common_name}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {audio.bird_info.scientific_name}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}

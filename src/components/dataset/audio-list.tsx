'use client'

import React, { useState } from 'react'
import { useAudioList } from '@/hooks/useAudioList'
import { AudioListParams } from '@/types/audio'
import { AudioItem } from './audio-item'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

interface AudioListProps {
  initialParams?: Partial<AudioListParams>
}

export function AudioList({ initialParams }: AudioListProps) {
  const [params, setParams] = useState<AudioListParams>({
    page: 1,
    limit: 12,
    search: '',
    ...initialParams,
  })

  const { data, isLoading, error } = useAudioList(params)

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setParams((p) => ({ ...p, search: e.target.value, page: 1 }))
  }

  const handlePageChange = (page: number) => {
    setParams((p) => ({ ...p, page }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const totalPages = data ? Math.ceil(data.total / data.limit) : 0

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Search Bar */}
      <div>
        <Input
          placeholder="Search audio files..."
          value={params.search}
          onChange={handleSearch}
          className="w-full"
        />
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="h-48 p-4">
              <Skeleton className="h-full" />
            </Card>
          ))}
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/30">
          <p className="text-sm text-red-700 dark:text-red-400">
            Error loading audio files. Please try again.
          </p>
        </div>
      )}

      {/* Audio Grid */}
      {data && !isLoading && (
        <>
          {data.items.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-8 text-center dark:border-slate-800 dark:bg-slate-900">
              <p className="text-slate-600 dark:text-slate-400">
                No audio files found. Try adjusting your search.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {data.items.map((audio, index) => (
                  <AudioItem key={audio.id} audio={audio} index={index} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => handlePageChange(params.page - 1)}
                    disabled={params.page === 1}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>

                  <div className="flex items-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                      .slice(Math.max(0, params.page - 3), params.page + 2)
                      .map((page) => (
                        <Button
                          key={page}
                          variant={page === params.page ? 'default' : 'outline'}
                          onClick={() => handlePageChange(page)}
                          size="sm"
                        >
                          {page}
                        </Button>
                      ))}
                  </div>

                  <Button
                    variant="outline"
                    onClick={() => handlePageChange(params.page + 1)}
                    disabled={params.page === totalPages}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}

              {/* Info */}
              <p className="text-center text-sm text-slate-600 dark:text-slate-400">
                Showing {data.items.length} of {data.total} results • Page {params.page} of{' '}
                {totalPages}
              </p>
            </>
          )}
        </>
      )}
    </motion.div>
  )
}

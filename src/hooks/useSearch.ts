'use client'

import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { searchService } from '@/services/search.service'
import { SearchResponse, SearchResult } from '@/types/search'

export function useSearch() {
  const [results, setResults] = useState<SearchResult[]>([])
  const [processingTime, setProcessingTime] = useState<number>(0)
  const [queryFile, setQueryFile] = useState<string | null>(null)

  const mutation = useMutation({
    mutationFn: async ({ file, topK }: { file: File; topK: number }) => {
      return searchService.search(file, topK)
    },
    onSuccess: (data: SearchResponse) => {
      setResults(data.results)
      setProcessingTime(data.processing_time_ms)
      setQueryFile(data.query_file)
    },
  })

  return {
    search: (file: File, topK: number) => mutation.mutate({ file, topK }),
    results,
    isLoading: mutation.isPending,
    error: mutation.error,
    processingTime,
    queryFile,
    reset: () => {
      setResults([])
      setProcessingTime(0)
      setQueryFile(null)
      mutation.reset()
    },
  }
}

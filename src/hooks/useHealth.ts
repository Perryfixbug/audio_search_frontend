'use client'

import { useQuery } from '@tanstack/react-query'
import { searchService } from '@/services/search.service'

export function useHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: () => searchService.getHealth(),
    refetchInterval: 30000, // Refetch every 30 seconds
    staleTime: 10000,
  })
}

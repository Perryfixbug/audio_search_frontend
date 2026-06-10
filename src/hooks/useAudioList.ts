'use client'

import { useQuery } from '@tanstack/react-query'
import { audioService } from '@/services/audio.service'
import { AudioListParams } from '@/types/audio'

export function useAudioList(params: AudioListParams) {
  return useQuery({
    queryKey: ['audio-list', params],
    queryFn: () => audioService.getAudioList(params),
    enabled: !!params,
  })
}

export function useAudioDetail(audioId: string) {
  return useQuery({
    queryKey: ['audio-detail', audioId],
    queryFn: () => audioService.getAudioById(audioId),
    enabled: !!audioId,
  })
}

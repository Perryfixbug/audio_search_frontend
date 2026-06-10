'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { audioService } from '@/services/audio.service'
import {
  OriginalAudioDetail,
  OriginalAudioListParams,
  OriginalAudioListResponse,
  ImportAudioResponse,
  UpdateAudioPayload,
  DeleteAudioResponse,
} from '@/types/audio'

export function useOriginalAudioList(params: OriginalAudioListParams) {
  return useQuery<OriginalAudioListResponse, unknown>({
    queryKey: ['original-audio-list', params],
    queryFn: () => audioService.getOriginalAudioList(params),
    staleTime: 1000 * 30,
  })
}

export function useOriginalAudioDetail(id: string) {
  return useQuery<OriginalAudioDetail, unknown>({
    queryKey: ['original-audio-detail', id],
    queryFn: () => audioService.getOriginalAudioById(id),
    enabled: !!id,
  })
}

export function useImportOriginalAudio() {
  const queryClient = useQueryClient()

  return useMutation<ImportAudioResponse, unknown, FormData>({
    mutationFn: (formData: FormData) => audioService.importOriginalFiles(formData),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['original-audio-list'] })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['original-audio-list'] })
    },
  })
}

export function useUpdateOriginalAudio() {
  const queryClient = useQueryClient()

  return useMutation<OriginalAudioDetail, unknown, { originalFilename: string; payload: UpdateAudioPayload }>({
    mutationFn: ({ originalFilename, payload }) =>
      audioService.updateOriginalAudio(originalFilename, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['original-audio-list'] })
      queryClient.invalidateQueries({ queryKey: ['original-audio-detail', variables.originalFilename] })
    },
  })
}

export function useDeleteOriginalAudio() {
  const queryClient = useQueryClient()

  return useMutation<DeleteAudioResponse, unknown, { originalFilename: string }>({
    mutationFn: ({ originalFilename }) => audioService.deleteOriginalAudio(originalFilename),
    onMutate: async ({ originalFilename }) => {
      await queryClient.cancelQueries({ queryKey: ['original-audio-list'] })
      const previousData = queryClient.getQueryData<OriginalAudioListResponse>(['original-audio-list'])
      if (previousData) {
        queryClient.setQueryData<OriginalAudioListResponse>(['original-audio-list'], {
          ...previousData,
          items: previousData.items.filter((item) => item.original_filename !== originalFilename),
          total: Math.max(0, previousData.total - 1),
        })
      }
      return { previousData }
    },
    onError: (_, __, context: any) => {
      if (context?.previousData) {
        queryClient.setQueryData(['original-audio-list'], context.previousData)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['original-audio-list'] })
    },
  })
}

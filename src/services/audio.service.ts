import { apiClient } from './api'
import {
  AudioFile,
  AudioDetail,
  AudioListParams,
  AudioListResponse,
  OriginalAudio,
  OriginalAudioDetail,
  OriginalAudioListParams,
  OriginalAudioListResponse,
  ImportAudioResponse,
  UpdateAudioPayload,
  DeleteAudioResponse,
} from '@/types/audio'

class AudioService {
  /**
   * Get legacy audio list with pagination and filters
   */
  async getAudioList(params: AudioListParams): Promise<AudioListResponse> {
    return apiClient.get<AudioListResponse>('/api/audio', {
      params,
    })
  }

  /**
   * Get legacy audio file by ID
   */
  async getAudioById(id: string): Promise<AudioDetail> {
    return apiClient.get<AudioDetail>(`/api/audio/${id}`)
  }

  /**
   * Get original audio list for dataset management
   */
  async getOriginalAudioList(params: OriginalAudioListParams): Promise<OriginalAudioListResponse> {
    return apiClient.get<OriginalAudioListResponse>('/api/audio/originals', {
      params,
    })
  }

  /**
   * Get original audio metadata and processing details
   */
  async getOriginalAudioById(id: string): Promise<OriginalAudioDetail> {
    return apiClient.get<OriginalAudioDetail>(`/api/audio/originals/${id}`)
  }

  /**
   * Import one or more original audio files
   */
  async importOriginalFiles(formData: FormData): Promise<ImportAudioResponse> {
    return apiClient.post<ImportAudioResponse>('/api/import', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  }

  /**
   * Update original audio metadata
   */
  async updateOriginalAudio(originalFilename: string, payload: UpdateAudioPayload): Promise<OriginalAudioDetail> {
    return apiClient.patch<OriginalAudioDetail>(
      `/api/audio/original/${encodeURIComponent(originalFilename)}`,
      payload
    )
  }

  /**
   * Delete original audio file and associated segments
   */
  async deleteOriginalAudio(originalFilename: string): Promise<DeleteAudioResponse> {
    return apiClient.delete<DeleteAudioResponse>(
      `/api/audio/original/${encodeURIComponent(originalFilename)}`
    )
  }

  /**
   * Search similar sounds
   */
  async searchSimilarSounds(file: File, topK: number = 5) {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('top_k', topK.toString())

    return apiClient.post('/api/search', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  }
}

export const audioService = new AudioService()

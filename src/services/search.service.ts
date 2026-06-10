import { apiClient } from './api'
import { SearchResponse } from '@/types/search'
import { HealthCheckResponse } from '@/types/api'

class SearchService {
  /**
   * Search for similar bird sounds
   */
  async search(file: File, topK: number = 5): Promise<SearchResponse> {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('top_k', topK.toString())

    return apiClient.post<SearchResponse>('/api/search', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  }

  /**
   * Get health status of the API
   */
  async getHealth(): Promise<HealthCheckResponse> {
    return apiClient.get<HealthCheckResponse>('/api/search/health')
  }
}

export const searchService = new SearchService()

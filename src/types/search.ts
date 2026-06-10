/**
 * Search Types
 */
export interface BirdInfo {
  common_name: string
  scientific_name: string
  summary?: string
  family?: string
  order?: string
  genus?: string
  local_image_path?: string
  conservation_status?: string
}

export interface SearchResult {
  rank: number
  original_filename: string
  aggregate_score: number
  best_similarity: number
  best_matching_segment: string
  matched_segments: number
  label: string
  bird_info: BirdInfo
}

export interface SearchResponse {
  success: boolean
  query_file: string
  top_k: number
  processing_time_ms: number
  results: SearchResult[]
  total_results: number
}

export interface SearchParams {
  file: File
  top_k: number
}

export interface SearchState {
  isLoading: boolean
  error: string | null
  results: SearchResult[]
  processingTime: number
  queryFile: string | null
}

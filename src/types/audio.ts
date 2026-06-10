import { PaginationParams } from './api'

/**
 * Audio/Bird Types
 */
export interface AudioFile {
  id: string
  filename: string
  original_filename: string
  label: string
  duration: number
  sample_rate: number
  channels: number
  bit_depth: number
  format: string
  size: number
  created_at: string
  updated_at: string
  file_path: string
}

export interface Taxonomy {
  kingdom: string
  phylum: string
  class: string
  order: string
  family: string
  genus: string
  species: string
}

export interface BirdMetadata {
  id: string
  common_name: string
  scientific_name: string
  taxonomy: Taxonomy
  conservation_status: 'LC' | 'NT' | 'VU' | 'EN' | 'CR' | 'EX'
  description?: string
  image_url?: string
  audio_id: string
}

export interface AudioDetail extends AudioFile {
  bird_info?: BirdMetadata
  features?: {
    mfcc?: number[]
    spectrogram?: string
    zero_crossing_rate?: number
  }
}

export interface AudioListParams extends PaginationParams {
  label?: string
  filename?: string
  original_filename?: string
  sort_by?: string
  sort_order?: 'asc' | 'desc'
  search?: string
}

export interface AudioListResponse {
  items: AudioFile[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface SegmentInfo {
  id: string
  filename: string
  duration: number
  sample_rate: number
  file_path: string
  created_at: string
  score?: number
}

export interface OriginalAudio extends AudioFile {
  segment_count: number
  segments?: SegmentInfo[]
  bird_info?: BirdMetadata
  local_image_path?: string
}

export interface OriginalAudioDetail extends OriginalAudio {
  processing_status?: 'uploading' | 'segmenting' | 'extracting' | 'indexing' | 'done'
  processing_time_ms?: number
}

export interface OriginalAudioListParams extends PaginationParams {
  search?: string
  filename?: string
  label?: string
  bird_name?: string
  start_date?: string
  end_date?: string
  sort_by?: string
  sort_order?: 'asc' | 'desc'
}

export interface OriginalAudioListResponse {
  items: OriginalAudio[]
  total: number
  page: number
  limit: number
  totalPages: number
  aggregate?: {
    total_segments: number
    total_species: number
    recent_imports: number
    average_segment_count: number
  }
}

export interface ImportAudioResult {
  original_filename: string
  label: string
  segments_created: number
  processing_time_ms: number
  status: 'success' | 'failed'
  error?: string
}

export interface ImportAudioResponse {
  success: boolean
  imported?: ImportAudioResult[]
  original_filename?: string
  label?: string
  segments_created?: number
  features_inserted?: number
  kdtree_rebuilt?: boolean
  processing_time_ms?: number
  message?: string
}

export interface UpdateAudioPayload {
  label?: string
  filename?: string
}

export interface DeleteAudioResponse {
  success: boolean
  message: string
}

// API Response Types
export interface ApiResponse<T = unknown> {
  success: boolean
  message?: string
  data?: T
  error?: string
}

export interface PaginationParams {
  page: number
  limit: number
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// Health Check Response
export interface HealthCheckResponse {
  status: 'healthy' | 'degraded'
  database: boolean
  models_loaded: boolean
  version: string
  timestamp: string
}

// Error Response
export interface ErrorResponse {
  success: false
  error: string
  message?: string
  details?: Record<string, unknown>
}

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public details?: Record<string, unknown>
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

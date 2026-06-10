import axios, { AxiosInstance, AxiosError } from 'axios'
import { ApiError, ErrorResponse } from '@/types/api'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

class AxiosAPI {
  private api: AxiosInstance

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // Response interceptor
    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError<ErrorResponse>) => {
        const response = error.response
        if (response) {
          const apiError = new ApiError(
            response.status,
            response.data?.error || 'UNKNOWN_ERROR',
            response.data?.message || error.message,
            response.data?.details
          )
          return Promise.reject(apiError)
        }

        if (error.message === 'Network Error') {
          const apiError = new ApiError(0, 'NETWORK_ERROR', 'Network connection failed')
          return Promise.reject(apiError)
        }

        const apiError = new ApiError(0, 'REQUEST_ERROR', error.message)
        return Promise.reject(apiError)
      }
    )
  }

  public getInstance(): AxiosInstance {
    return this.api
  }

  public async get<T>(url: string, config?: any): Promise<T> {
    const response = await this.api.get<T>(url, config)
    return response.data
  }

  public async post<T>(url: string, data?: any, config?: any): Promise<T> {
    const response = await this.api.post<T>(url, data, config)
    return response.data
  }

  public async put<T>(url: string, data?: any, config?: any): Promise<T> {
    const response = await this.api.put<T>(url, data, config)
    return response.data
  }

  public async patch<T>(url: string, data?: any, config?: any): Promise<T> {
    const response = await this.api.patch<T>(url, data, config)
    return response.data
  }

  public async delete<T>(url: string, config?: any): Promise<T> {
    const response = await this.api.delete<T>(url, config)
    return response.data
  }
}

export const apiClient = new AxiosAPI()
export default apiClient.getInstance()

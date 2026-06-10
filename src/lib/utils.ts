import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format file size to human readable format
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'

  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}

/**
 * Format duration in seconds to MM:SS
 */
export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = Math.round(seconds % 60)
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

/**
 * Format date to readable format
 */
export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/**
 * Validate audio file
 */
export function isValidAudioFile(file: File): boolean {
  const validTypes = ['audio/wav', 'audio/mpeg', 'audio/mp3', 'audio/ogg']
  const maxSize = 10 * 1024 * 1024 // 10MB

  return validTypes.includes(file.type) && file.size <= maxSize
}

/**
 * Get audio file validation errors
 */
export function getAudioValidationErrors(file: File): string[] {
  const errors: string[] = []
  const validTypes = ['audio/wav', 'audio/mpeg', 'audio/mp3', 'audio/ogg']
  const maxSize = 10 * 1024 * 1024 // 10MB

  if (!validTypes.includes(file.type)) {
    errors.push('Only WAV, MP3, and OGG files are supported')
  }

  if (file.size > maxSize) {
    errors.push('File size must be less than 10MB')
  }

  return errors
}

/**
 * Convert similarity distance to percentage
 */
export function distanceToSimilarity(distance: number, maxDistance = 10): number {
  return Math.max(0, Math.round((1 - distance / maxDistance) * 100))
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout

  return function (...args: Parameters<T>) {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), delay)
  }
}

/**
 * Get conservation status color
 */
export function getConservationStatusColor(
  status: string
): {
  bg: string
  text: string
  border: string
} {
  const statusColors: Record<
    string,
    { bg: string; text: string; border: string }
  > = {
    LC: { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-300' },
    NT: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-300' },
    VU: { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-300' },
    EN: { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-300' },
    CR: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' },
    EX: { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-300' },
  }

  return statusColors[status] || statusColors.LC
}

/**
 * Get rank badge color
 */
export function getRankBadgeColor(rank: number): string {
  switch (rank) {
    case 1:
      return 'bg-yellow-500 text-white'
    case 2:
      return 'bg-gray-400 text-white'
    case 3:
      return 'bg-orange-600 text-white'
    default:
      return 'bg-slate-600 text-white'
  }
}

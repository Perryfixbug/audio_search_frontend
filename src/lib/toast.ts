import { toast } from 'sonner'

export function showSuccessToast(message: string) {
  toast.success(message, {
    duration: 3000,
  })
}

export function showErrorToast(message: string) {
  toast.error(message, {
    duration: 4000,
  })
}

export function showLoadingToast(message: string) {
  return toast.loading(message)
}

export function updateToast(id: string | number, message: string, type: 'success' | 'error' = 'success') {
  toast[type](message, {
    duration: 3000,
  })
}

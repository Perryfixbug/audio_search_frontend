'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Trash2 } from 'lucide-react'

interface DeleteAudioDialogProps {
  open: boolean
  filename: string
  onCancel: () => void
  onConfirm: () => void
  isDeleting?: boolean
}

export function DeleteAudioDialog({
  open,
  filename,
  onCancel,
  onConfirm,
  isDeleting = false,
}: DeleteAudioDialogProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white">
              <Trash2 className="h-5 w-5" />
            </span>
            <div>
              <CardTitle className="text-lg">Confirm delete</CardTitle>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                This will delete the original audio and all related segments.
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950/20 dark:text-red-300">
            <p className="font-semibold">Warning</p>
            <p>
              Segments linked to <span className="font-semibold">{filename}</span> will be removed and the KDTree will be rebuilt.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
            <Button variant="outline" onClick={onConfirm} isLoading={isDeleting}>
              Delete permanently
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

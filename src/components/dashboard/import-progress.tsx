'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Loader2 } from 'lucide-react'

interface ImportProgressProps {
  phase: 'idle' | 'uploading' | 'segmenting' | 'extracting' | 'indexing' | 'done'
  resultCount?: number
}

const phases = [
  { value: 'uploading', label: 'Uploading audio files' },
  { value: 'segmenting', label: 'Segmenting audio' },
  { value: 'extracting', label: 'Extracting features' },
  { value: 'indexing', label: 'Updating search index' },
  { value: 'done', label: 'Complete' },
] as const

export function ImportProgress({ phase, resultCount }: ImportProgressProps) {
  return (
    <div className="space-y-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Import workflow</p>
        <span className="text-xs text-slate-500 dark:text-slate-400">{phase === 'done' ? 'Finished' : 'In progress'}</span>
      </div>
      <div className="space-y-3">
        {phases.map((step) => {
          const active = step.value === phase
          const isDonePhase = phase === 'done'
          const completed = phase !== 'idle' && step.value !== phase && phase !== 'uploading'
          const showCheckIcon = (isDonePhase && step.value === 'done') || (!active && completed)

          return (
            <motion.div
              key={step.value}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3"
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs ${
                  active ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                {showCheckIcon ? (
                  <CheckCircle className="h-4 w-4" />
                ) : active ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  step.value.slice(0, 1).toUpperCase()
                )}
              </span>
              <div>
                <p className={`text-sm font-medium ${active ? 'text-slate-900 dark:text-slate-100' : 'text-slate-600 dark:text-slate-400'}`}>
                  {step.label}
                </p>
                {active && phase !== 'done' && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">This step is running...</p>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
      {phase === 'done' && resultCount !== undefined && (
        <div className="rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-300">
          Imported {resultCount} audio file{resultCount > 1 ? 's' : ''} successfully.
        </div>
      )}
    </div>
  )
}

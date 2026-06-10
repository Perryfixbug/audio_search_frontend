'use client'

import React from 'react'
import { ImportAudioForm } from '@/components/dashboard/import-audio-form'
import { motion } from 'framer-motion'

export default function DashboardImportPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-cyan-50/40 to-slate-100 dark:from-slate-950 dark:via-cyan-950/10 dark:to-slate-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-50">
            Import original audio
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Add new original recordings to the dataset and start the processing pipeline for segmentation, feature extraction, and index updates.
          </p>
        </motion.div>

        <ImportAudioForm />
      </div>
    </div>
  )
}

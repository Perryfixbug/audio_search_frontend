'use client'

import React from 'react'
import { AudioList } from '@/components/dataset/audio-list'
import { motion } from 'framer-motion'

export default function DatasetPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50/50 to-slate-100/50 dark:from-slate-950 dark:via-slate-900/50 dark:to-slate-900/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-slate-900 dark:text-slate-50">
            Audio Dataset
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Browse and explore the complete collection of bird sound recordings.
          </p>
        </motion.div>

        {/* Audio List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <AudioList />
        </motion.div>
      </div>
    </div>
  )
}

'use client'

import React from 'react'
import { useSearch } from '@/hooks/useSearch'
import { AudioUpload } from '@/components/search/audio-upload'
import { SearchResults } from '@/components/search/search-results'
import { HealthStatusWidget } from '@/components/common/health-status'
import { motion } from 'framer-motion'
import { Bird } from 'lucide-react'

export default function Home() {
  const { search, results, isLoading, processingTime, queryFile } = useSearch()

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/30 to-cyan-50/30 dark:from-slate-950 dark:via-emerald-950/10 dark:to-cyan-950/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <div className="inline-flex items-center justify-center gap-3 mb-6 p-3 rounded-full bg-emerald-100/50 dark:bg-emerald-950/50">
            <Bird className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              Advanced Audio Recognition
            </span>
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold mb-4 gradient-text">
            Bird Sound Recognition
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-2">
            Discover bird species by uploading audio recordings. Our AI-powered system uses advanced
            deep learning to identify and match similar bird sounds in milliseconds.
          </p>

          <p className="text-sm text-slate-500 dark:text-slate-500">
            Content-Based Image Retrieval (CBIR) System powered by cutting-edge technology
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
          {/* Left Column - Upload */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-20 space-y-4">
              <HealthStatusWidget />
            </div>
          </motion.div>

          {/* Center Column - Search Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="glass-effect rounded-2xl p-8 border border-white/20 dark:border-slate-800/20">
              <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-slate-50">
                Search for Birds
              </h2>
              <AudioUpload onFileSelect={search} isLoading={isLoading} />
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 p-1">
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-900 p-6 h-full flex flex-col justify-center">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50 mb-3">
                  Features
                </h3>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                    <span>Real-time audio analysis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                    <span>Extended dataset</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                    <span>Accurate species matching</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                    <span>Conservation data</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Results Section */}
        {(results.length > 0 || isLoading) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-slate-50">
                Search Results
              </h2>
              <SearchResults
                results={results}
                processingTime={processingTime}
                queryFile={queryFile}
                isLoading={isLoading}
              />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

'use client'

import React from 'react'
import { OriginalAudioTable } from '@/components/dashboard/original-audio-table'

export default function DashboardOriginalAudiosPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/30 to-cyan-50/30 dark:from-slate-950 dark:via-emerald-950/10 dark:to-cyan-950/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <OriginalAudioTable />
      </div>
    </div>
  )
}

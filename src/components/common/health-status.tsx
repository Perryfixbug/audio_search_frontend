'use client'

import React from 'react'
import { useHealth } from '@/hooks/useHealth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, AlertCircle, Loader } from 'lucide-react'
import { motion } from 'framer-motion'

export function HealthStatusWidget() {
  const { data: health, isLoading, error } = useHealth()

  if (isLoading) {
    return (
      <Card className="border-slate-200 dark:border-slate-800">
        <CardContent className="p-4 flex items-center gap-2">
          <Loader className="h-4 w-4 animate-spin text-slate-400" />
          <span className="text-sm text-slate-600 dark:text-slate-400">
            Checking API status...
          </span>
        </CardContent>
      </Card>
    )
  }

  const isHealthy = !error && health?.status === 'healthy'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Card className={`border-l-4 ${isHealthy ? 'border-l-emerald-500' : 'border-l-yellow-500'}`}>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm">API Status</CardTitle>
            <Badge variant={isHealthy ? 'success' : 'warning'}>
              {isHealthy ? 'Healthy' : 'Degraded'}
            </Badge>
          </div>
        </CardHeader>

        {health && (
          <CardContent className="space-y-2">
            <div className="flex items-center gap-2">
              {health.database ? (
                <CheckCircle className="h-4 w-4 text-emerald-600" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-600" />
              )}
              <span className="text-xs text-slate-600 dark:text-slate-400">
                Database: <span className="font-medium">{health.database ? 'OK' : 'Error'}</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              {health.models_loaded ? (
                <CheckCircle className="h-4 w-4 text-emerald-600" />
              ) : (
                <AlertCircle className="h-4 w-4 text-yellow-600" />
              )}
              <span className="text-xs text-slate-600 dark:text-slate-400">
                Models: <span className="font-medium">{health.models_loaded ? 'Loaded' : 'Loading'}</span>
              </span>
            </div>

            {health.version && (
              <p className="text-xs text-slate-500 dark:text-slate-500 pt-2 border-t border-slate-200 dark:border-slate-700">
                v{health.version}
              </p>
            )}
          </CardContent>
        )}
      </Card>
    </motion.div>
  )
}

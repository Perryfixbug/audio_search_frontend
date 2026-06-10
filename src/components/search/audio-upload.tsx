'use client'

import React, { useState } from 'react'
import { Upload, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { isValidAudioFile, getAudioValidationErrors, formatFileSize } from '@/lib/utils'
import { motion } from 'framer-motion'

interface AudioUploadProps {
  onFileSelect: (file: File, topK: number) => void
  isLoading?: boolean
  errors?: string[]
}

export function AudioUpload({ onFileSelect, isLoading = false, errors = [] }: AudioUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [topK, setTopK] = useState<number>(5)
  const [dragActive, setDragActive] = useState(false)
  const [validationErrors, setValidationErrors] = useState<string[]>([])

  const handleFile = (file: File) => {
    if (!isValidAudioFile(file)) {
      const errs = getAudioValidationErrors(file)
      setValidationErrors(errs)
      return
    }

    setValidationErrors([])
    setSelectedFile(file)
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const files = e.dataTransfer.files
    if (files && files[0]) {
      handleFile(files[0])
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files[0]) {
      handleFile(files[0])
    }
  }

  const handleSearch = () => {
    if (selectedFile) {
      onFileSelect(selectedFile, topK)
    }
  }

  const handleReset = () => {
    setSelectedFile(null)
    setValidationErrors([])
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* Upload Zone */}
      <motion.div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        animate={{ scale: dragActive ? 1.02 : 1 }}
        className={`relative flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed px-6 py-12 transition-colors ${
          dragActive
            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950'
            : 'border-slate-300 bg-slate-50 hover:border-emerald-400 dark:border-slate-600 dark:bg-slate-900'
        }`}
      >
        <Upload className="h-12 w-12 text-emerald-600 dark:text-emerald-400" />
        <div className="text-center">
          <p className="text-lg font-semibold text-slate-900 dark:text-slate-50">
            Drag and drop your audio file
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            or click to browse (WAV, MP3, OGG - max 10MB)
          </p>
        </div>

        <label htmlFor="audio-input" className="cursor-pointer">
          <span className="inline-flex items-center justify-center rounded-lg font-medium transition-colors px-4 py-2 text-sm bg-slate-200 text-slate-900 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600">
            Choose File
          </span>
        </label>

        <input
          id="audio-input"
          type="file"
          accept=".wav,.mp3,.ogg,audio/wav,audio/mpeg,audio/ogg"
          onChange={handleInputChange}
          className="hidden"
        />
      </motion.div>

      {/* Selected File Info */}
      {selectedFile && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/30"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="font-medium text-slate-900 dark:text-slate-50">{selectedFile.name}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {formatFileSize(selectedFile.size)}
              </p>
            </div>
            <Badge variant="success">Selected</Badge>
          </div>
        </motion.div>
      )}

      {/* Validation Errors */}
      {validationErrors.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/30"
        >
          {validationErrors.map((error, index) => (
            <div key={index} className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
            </div>
          ))}
        </motion.div>
      )}

      {/* Top K Selection */}
      <div className="flex items-center gap-4">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
          Number of results (top_k): 5
        </label>
        {/* <Input
          type="number"
          min="1"
          max="20"
          value={5}
          onChange={(e) => setTopK(Math.max(1, Math.min(20, parseInt(e.target.value) || 5)))}
          className="w-20"
        /> */}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          onClick={handleSearch}
          disabled={!selectedFile || isLoading || validationErrors.length > 0}
          isLoading={isLoading}
          size="lg"
          className="flex-1"
        >
          Search
        </Button>
        {selectedFile && (
          <Button onClick={handleReset} variant="outline" size="lg">
            Reset
          </Button>
        )}
      </div>
    </motion.div>
  )
}

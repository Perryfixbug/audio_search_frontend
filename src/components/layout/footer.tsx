'use client'

import React from 'react'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* About */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                About
              </h3>
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
                Bird Sound Content-Based Image Retrieval System using deep learning and audio
                processing.
              </p>
            </div>

            {/* Links */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Links
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <a href="/" className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/dataset" className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100">
                    Dataset
                  </a>
                </li>
              </ul>
            </div>

            {/* Info */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Info
              </h3>
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
                © 2024 Bird Sound CBIR. Built with Next.js and AI.
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-8 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Bird Sound Content-Based Image Retrieval System
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

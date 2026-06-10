'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

const Skeleton = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700',
      className
    )}
    {...props}
  />
)

export { Skeleton }

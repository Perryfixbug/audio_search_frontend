'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface SelectContextType {
  value: string
  onValueChange: (value: string) => void
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}

const SelectContext = React.createContext<SelectContextType | undefined>(
  undefined
)

const Select = ({
  value: controlledValue,
  onValueChange: controlledOnValueChange,
  defaultValue,
  children,
}: {
  value?: string
  onValueChange?: (value: string) => void
  defaultValue?: string
  children: React.ReactNode
}) => {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(
    defaultValue || ''
  )
  const [isOpen, setIsOpen] = React.useState(false)

  const isControlled = controlledValue !== undefined
  const value = isControlled ? controlledValue : uncontrolledValue
  const onValueChange = isControlled
    ? controlledOnValueChange ||
      (() => {
        /* noop */
      })
    : setUncontrolledValue

  return (
    <SelectContext.Provider value={{ value, onValueChange, isOpen, setIsOpen }}>
      <div>{children}</div>
    </SelectContext.Provider>
  )
}

const SelectTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, ...props }, ref) => {
  const context = React.useContext(SelectContext)
  if (!context) {
    throw new Error('SelectTrigger must be used within a Select component')
  }

  return (
    <button
      ref={ref}
      onClick={() => context.setIsOpen(!context.isOpen)}
      className={cn(
        'flex h-10 w-full items-center justify-between rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-50',
        className
      )}
      {...props}
    >
      {children}
      <svg
        className={cn(
          'h-4 w-4 opacity-50 transition-transform',
          context.isOpen && 'rotate-180'
        )}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>
  )
})
SelectTrigger.displayName = 'SelectTrigger'

const SelectContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const context = React.useContext(SelectContext)
  if (!context) {
    throw new Error('SelectContent must be used within a Select component')
  }

  if (!context.isOpen) return null

  return (
    <div
      ref={ref}
      className={cn(
        'absolute z-50 max-h-96 w-full rounded-lg border border-slate-300 bg-white shadow-lg dark:border-slate-600 dark:bg-slate-900 overflow-y-auto',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
})
SelectContent.displayName = 'SelectContent'

interface SelectItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string
}

const SelectItem = React.forwardRef<HTMLDivElement, SelectItemProps>(
  ({ className, value, children, onClick, ...props }, ref) => {
    const context = React.useContext(SelectContext)
    if (!context) {
      throw new Error('SelectItem must be used within a Select component')
    }

    const isSelected = context.value === value

    return (
      <div
        ref={ref}
        onClick={(e) => {
          context.onValueChange(value)
          context.setIsOpen(false)
          onClick?.(e)
        }}
        className={cn(
          'relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-slate-100 dark:hover:bg-slate-800',
          isSelected && 'bg-slate-100 dark:bg-slate-800',
          className
        )}
        {...props}
      >
        {isSelected && (
          <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
            <svg
              className="h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </span>
        )}
        {children}
      </div>
    )
  }
)
SelectItem.displayName = 'SelectItem'

export { Select, SelectTrigger, SelectContent, SelectItem }

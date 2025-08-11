
import React from 'react'
import { cn } from '@/utils/cn'

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn('h-9 w-full rounded-xl border border-zinc-800 bg-zinc-900/60 px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-zinc-500', className)}
        {...props}
      />
    )
  }
)
Input.displayName = 'Input'

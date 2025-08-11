
import React from 'react'
import { cn } from '@/utils/cn'

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn('inline-flex items-center rounded-full border border-zinc-700 px-2 py-0.5 text-xs text-zinc-300', className)} {...props} />
}

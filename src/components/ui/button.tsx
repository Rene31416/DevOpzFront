
import React from 'react'
import { cn } from '@/utils/cn'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'secondary' | 'outline'
}

export function Button({ className, variant = 'default', ...props }: Props) {
  const base = 'inline-flex items-center justify-center rounded-2xl text-sm font-medium transition-colors h-9 px-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ring-offset-zinc-950'
  const styles = {
    default: 'bg-zinc-100 text-zinc-900 hover:bg-white focus-visible:ring-zinc-400',
    secondary: 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700 focus-visible:ring-zinc-600',
    outline: 'border border-zinc-700 bg-transparent text-zinc-100 hover:bg-zinc-800/50 focus-visible:ring-zinc-600',
  }[variant]
  return <button className={cn(base, styles, className)} {...props} />
}

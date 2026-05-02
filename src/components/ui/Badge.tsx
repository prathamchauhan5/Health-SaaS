import type { PropsWithChildren } from 'react'

type BadgeTone = 'success' | 'muted' | 'info'

interface BadgeProps extends PropsWithChildren {
  tone?: BadgeTone
}

const toneClasses: Record<BadgeTone, string> = {
  success: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  muted: 'bg-slate-100 text-slate-600 ring-slate-200',
  info: 'bg-cyan-50 text-cyan-700 ring-cyan-200',
}

export function Badge({ children, tone = 'muted' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${toneClasses[tone]}`}
    >
      {children}
    </span>
  )
}

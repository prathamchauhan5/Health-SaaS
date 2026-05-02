interface EmptyStateProps {
  title: string
  message: string
}

export function EmptyState({ message, title }: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-dashed border-slate-200 bg-white p-8 text-center">
      <h2 className="text-lg font-semibold text-slate-950">{title}</h2>
      <p className="mt-2 text-sm text-slate-500">{message}</p>
    </div>
  )
}

import type { ViewMode } from '../types'

interface ViewModeToggleProps {
  value: ViewMode
  onChange: (viewMode: ViewMode) => void
}

const viewModes: Array<{ label: string; value: ViewMode }> = [
  { label: 'Grid', value: 'grid' },
  { label: 'List', value: 'list' },
]

export function ViewModeToggle({ onChange, value }: ViewModeToggleProps) {
  return (
    <div className="inline-flex rounded-md border border-slate-200 bg-white p-1">
      {viewModes.map((viewMode) => (
        <button
          aria-pressed={value === viewMode.value}
          className={`h-9 rounded px-3 text-sm font-semibold transition ${
            value === viewMode.value
              ? 'bg-teal-700 text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
          key={viewMode.value}
          onClick={() => onChange(viewMode.value)}
          type="button"
        >
          {viewMode.label}
        </button>
      ))}
    </div>
  )
}

import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export function Input({ className = '', error, id, label, ...props }: InputProps) {
  const inputId = id ?? props.name ?? label

  return (
    <label className="block text-sm font-medium text-slate-700" htmlFor={inputId}>
      <span>{label}</span>
      <input
        className={`mt-2 h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100 ${className}`}
        id={inputId}
        {...props}
      />
      {error ? <span className="mt-1 block text-xs text-rose-600">{error}</span> : null}
    </label>
  )
}

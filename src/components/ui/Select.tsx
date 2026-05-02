import type { SelectHTMLAttributes } from 'react'

interface SelectOption<TValue extends string> {
  label: string
  value: TValue
}

interface SelectProps<TValue extends string>
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: SelectOption<TValue>[]
}

export function Select<TValue extends string>({
  className = '',
  label,
  options,
  id,
  ...props
}: SelectProps<TValue>) {
  const selectId = id ?? props.name ?? label

  return (
    <label className="block text-sm font-medium text-slate-700" htmlFor={selectId}>
      <span>{label}</span>
      <select
        className={`mt-2 h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100 ${className}`}
        id={selectId}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

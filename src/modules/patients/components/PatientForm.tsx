import { useState, type FormEvent } from 'react'
import { Button } from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'
import { Select } from '../../../components/ui/Select'
import type { PatientDraft, PatientGender, PatientStatus } from '../types'

interface PatientFormProps {
  disabled?: boolean
  onSubmit: (patient: PatientDraft) => Promise<void>
}

interface PatientFormState {
  name: string
  age: string
  gender: PatientGender
  status: PatientStatus
  lastVisit: string
}

interface PatientFormErrors {
  name?: string
  age?: string
  lastVisit?: string
}

const initialState: PatientFormState = {
  name: '',
  age: '',
  gender: 'female',
  status: 'active',
  lastVisit: new Date().toISOString().slice(0, 10),
}

function validateForm(formState: PatientFormState): PatientFormErrors {
  const errors: PatientFormErrors = {}
  const age = Number(formState.age)

  if (!formState.name.trim()) {
    errors.name = 'Name is required'
  }

  if (!Number.isInteger(age) || age < 1 || age > 120) {
    errors.age = 'Enter an age between 1 and 120'
  }

  if (!formState.lastVisit) {
    errors.lastVisit = 'Last visit is required'
  }

  return errors
}

export function PatientForm({ disabled = false, onSubmit }: PatientFormProps) {
  const [formState, setFormState] = useState<PatientFormState>(initialState)
  const [errors, setErrors] = useState<PatientFormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validateForm(formState)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setIsSubmitting(true)

    try {
      await onSubmit({
        name: formState.name.trim(),
        age: Number(formState.age),
        gender: formState.gender,
        status: formState.status,
        lastVisit: formState.lastVisit,
      })
      setFormState(initialState)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form
      className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm lg:grid-cols-[1.4fr_0.7fr_0.8fr_0.8fr_0.9fr_auto]"
      onSubmit={(event) => void handleSubmit(event)}
    >
      <Input
        disabled={disabled || isSubmitting}
        error={errors.name}
        label="Name"
        name="name"
        onChange={(event) =>
          setFormState((current) => ({ ...current, name: event.target.value }))
        }
        placeholder="Patient name"
        value={formState.name}
      />
      <Input
        disabled={disabled || isSubmitting}
        error={errors.age}
        label="Age"
        min={1}
        name="age"
        onChange={(event) =>
          setFormState((current) => ({ ...current, age: event.target.value }))
        }
        placeholder="Age"
        type="number"
        value={formState.age}
      />
      <Select<PatientGender>
        disabled={disabled || isSubmitting}
        label="Gender"
        name="gender"
        onChange={(event) =>
          setFormState((current) => ({
            ...current,
            gender: event.target.value as PatientGender,
          }))
        }
        options={[
          { label: 'Female', value: 'female' },
          { label: 'Male', value: 'male' },
          { label: 'Other', value: 'other' },
        ]}
        value={formState.gender}
      />
      <Select<PatientStatus>
        disabled={disabled || isSubmitting}
        label="Status"
        name="status"
        onChange={(event) =>
          setFormState((current) => ({
            ...current,
            status: event.target.value as PatientStatus,
          }))
        }
        options={[
          { label: 'Active', value: 'active' },
          { label: 'Inactive', value: 'inactive' },
        ]}
        value={formState.status}
      />
      <Input
        disabled={disabled || isSubmitting}
        error={errors.lastVisit}
        label="Last visit"
        name="lastVisit"
        onChange={(event) =>
          setFormState((current) => ({
            ...current,
            lastVisit: event.target.value,
          }))
        }
        type="date"
        value={formState.lastVisit}
      />
      <div className="flex items-end">
        <Button className="w-full" disabled={disabled || isSubmitting} type="submit">
          {isSubmitting ? 'Adding...' : 'Add patient'}
        </Button>
      </div>
    </form>
  )
}

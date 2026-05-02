import { useMemo, useState, type FormEvent } from 'react'
import { Button } from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'
import { signUpWithEmail } from '../../../services/firebase/auth.service'
import { useAuthStore } from '../../../app/store/auth.store'

interface FormState {
  email: string
  password: string
  passwordConfirm: string
}

interface FormErrors {
  email?: string
  password?: string
  passwordConfirm?: string
}

const initialFormState: FormState = {
  email: '',
  password: '',
  passwordConfirm: '',
}

function validateForm(formState: FormState): FormErrors {
  const errors: FormErrors = {}

  if (!formState.email.trim()) {
    errors.email = 'Email is required'
  } else if (!/^\S+@\S+\.\S+$/.test(formState.email)) {
    errors.email = 'Use a valid email address'
  }

  if (!formState.password) {
    errors.password = 'Password is required'
  } else if (formState.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }

  if (formState.password !== formState.passwordConfirm) {
    errors.passwordConfirm = 'Passwords do not match'
  }

  return errors
}

export function SignUpForm() {
  const setUser = useAuthStore((state) => state.setUser)
  const [formState, setFormState] = useState<FormState>(initialFormState)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [authError, setAuthError] = useState<string | null>(null)

  const canSubmit = useMemo(
    () => formState.email.trim().length > 0 && formState.password.length > 0,
    [formState.email, formState.password],
  )

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validateForm(formState)
    setErrors(nextErrors)
    setAuthError(null)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setIsSubmitting(true)

    try {
      const user = await signUpWithEmail(formState.email.trim(), formState.password)
      setUser(user)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to sign up right now'
      setAuthError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="space-y-5" onSubmit={(event) => void handleSubmit(event)}>
      <Input
        autoComplete="email"
        error={errors.email}
        label="Email"
        name="email"
        onChange={(event) =>
          setFormState((current) => ({ ...current, email: event.target.value }))
        }
        placeholder="ops@care.example"
        type="email"
        value={formState.email}
      />
      <Input
        autoComplete="new-password"
        error={errors.password}
        label="Password"
        name="password"
        onChange={(event) =>
          setFormState((current) => ({
            ...current,
            password: event.target.value,
          }))
        }
        placeholder="Create password"
        type="password"
        value={formState.password}
      />
      <Input
        autoComplete="new-password"
        error={errors.passwordConfirm}
        label="Confirm password"
        name="passwordConfirm"
        onChange={(event) =>
          setFormState((current) => ({
            ...current,
            passwordConfirm: event.target.value,
          }))
        }
        placeholder="Confirm password"
        type="password"
        value={formState.passwordConfirm}
      />
      {authError ? (
        <div className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {authError}
        </div>
      ) : null}
      <Button className="w-full" disabled={!canSubmit || isSubmitting} type="submit">
        {isSubmitting ? 'Creating account...' : 'Create account'}
      </Button>
    </form>
  )
}

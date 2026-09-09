import { useCallback, useState } from 'react'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+]?[\d\s()-]{10,15}$/

export const INITIAL_VALUES = {
  name: '',
  businessName: '',
  phone: '',
  email: '',
  businessType: '',
  monthlyOrders: '',
  city: '',
  requirements: '',
}

const REQUIRED = ['name', 'businessName', 'phone', 'email', 'businessType', 'monthlyOrders']

export function validate(values) {
  const errors = {}
  REQUIRED.forEach((key) => {
    if (!values[key]?.trim()) errors[key] = 'This field is required'
  })
  if (values.email.trim() && !EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Enter a valid email address'
  }
  if (values.phone.trim() && !PHONE_RE.test(values.phone.trim())) {
    errors.phone = 'Enter a valid phone number'
  }
  return errors
}

/** Placeholder transport — swap with a real API call later, same signature. */
async function defaultSubmit(values) {
  await new Promise((resolve) => setTimeout(resolve, 900))
  return { ok: true, values }
}

/**
 * API-ready form logic for the Book Demo form.
 * No backend is connected yet — pass a real `submitFn(values)` (e.g. a
 * fetch to your endpoint) when one exists; nothing else changes.
 */
export function useBookDemoForm(submitFn = defaultSubmit) {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const setField = useCallback((name, value) => {
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e))
  }, [])

  const handleSubmit = useCallback(
    async (event) => {
      event?.preventDefault()
      const nextErrors = validate(values)
      setErrors(nextErrors)
      if (Object.values(nextErrors).some(Boolean)) return

      setStatus('sending')
      try {
        await submitFn(values)
        setStatus('success')
        setValues(INITIAL_VALUES)
      } catch {
        setStatus('error')
      }
    },
    [values, submitFn],
  )

  const reset = useCallback(() => {
    setValues(INITIAL_VALUES)
    setErrors({})
    setStatus('idle')
  }, [])

  return { values, errors, status, setField, handleSubmit, reset }
}

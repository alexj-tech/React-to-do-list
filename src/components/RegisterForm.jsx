import { useState } from 'react'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Validation rules, checked before the form is sent
const formSchema = yup.object({
  username: yup.string().trim().required('Username is required').min(3, 'At least 3 characters'),
  email: yup.string().trim().required('Email is required').email('Enter a valid email'),
  password: yup.string().required('Password is required').min(8, 'At least 8 characters'),
  confirmPassword: yup
    .string()
    .required('Please confirm your password')
    .oneOf([yup.ref('password')], 'Passwords do not match'),
})

const RegisterForm = () => {
  const { register: registerAccount } = useAuth()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(formSchema) })

  const submitData = async ({ username, email, password }) => {
    setServerError('')
    try {
      await registerAccount({ username, email, password })
      // Send the user to login, with a message to show there
      navigate('/login', { state: { registered: true, email } })
    } catch (e) {
      setServerError(e.message)
    }
  }

  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register</h1>
          <p className="py-6">Create an account to keep your own task list.</p>
        </div>
        <div className="card shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
          <form className="card-body" onSubmit={handleSubmit(submitData)} noValidate>
            {serverError && (
              <div role="alert" className="alert alert-error text-sm">
                {serverError}
              </div>
            )}

            <Field label="Username" error={errors.username?.message}>
              <input type="text" placeholder="username" className="input input-bordered" {...register('username')} />
            </Field>

            <Field label="Email" error={errors.email?.message}>
              <input type="email" placeholder="email" className="input input-bordered" {...register('email')} />
            </Field>

            <Field label="Password" error={errors.password?.message}>
              <input type="password" placeholder="password" className="input input-bordered" {...register('password')} />
            </Field>

            <Field label="Confirm password" error={errors.confirmPassword?.message}>
              <input
                type="password"
                placeholder="confirm password"
                className="input input-bordered"
                {...register('confirmPassword')}
              />
            </Field>

            <div className="form-control mt-6">
              <button className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? 'Creating account...' : 'Register'}
              </button>
            </div>
            <p className="text-sm text-center">
              Already have an account?{' '}
              <Link to="/login" className="link link-primary">
                Log in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

// One labelled input with its error message underneath
export function Field({ label, error, children }) {
  return (
    <label className="form-control">
      <span className="label label-text">{label}</span>
      {children}
      {error && <span className="text-error text-sm mt-1">{error}</span>}
    </label>
  )
}

export default RegisterForm

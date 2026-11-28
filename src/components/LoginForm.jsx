import { useState } from 'react'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Field } from './RegisterForm'

const formSchema = yup.object({
  email: yup.string().trim().required('Email is required').email('Enter a valid email'),
  password: yup.string().required('Password is required'),
})

const LoginForm = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [serverError, setServerError] = useState('')

  // Came here right after registering? Show a message and fill in the email
  const justRegistered = location.state?.registered

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(formSchema),
    defaultValues: { email: location.state?.email ?? '' },
  })

  const submitData = async (data) => {
    setServerError('')
    try {
      await login(data)
      navigate('/dashboard')
    } catch (e) {
      setServerError(e.message)
    }
  }

  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Login</h1>
          <p className="py-6">Log in to see your tasks.</p>
        </div>
        <div className="card shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
          <form className="card-body" onSubmit={handleSubmit(submitData)} noValidate>
            {justRegistered && !serverError && (
              <div role="status" className="alert alert-success text-sm">
                Account created. You can log in now.
              </div>
            )}
            {serverError && (
              <div role="alert" className="alert alert-error text-sm">
                {serverError}
              </div>
            )}

            <Field label="Email" error={errors.email?.message}>
              <input type="email" placeholder="email" className="input input-bordered" {...register('email')} />
            </Field>

            <Field label="Password" error={errors.password?.message}>
              <input type="password" placeholder="password" className="input input-bordered" {...register('password')} />
            </Field>

            <div className="form-control mt-6">
              <button className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? 'Logging in...' : 'Login'}
              </button>
            </div>
            <p className="text-sm text-center">
              No account yet?{' '}
              <Link to="/register" className="link link-primary">
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginForm

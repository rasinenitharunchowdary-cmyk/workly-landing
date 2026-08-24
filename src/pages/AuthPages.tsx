import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, Sparkles } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useForm, type UseFormRegisterReturn, type UseFormSetError } from 'react-hook-form'
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { ApiError } from '../lib/api'
import { authSite } from '../lib/site'
import { useAuth } from '../features/auth/AuthProvider'
import { authApi } from '../features/auth/api'
import { forgotPasswordSchema, loginSchema, resetPasswordSchema, signUpSchema } from '../features/auth/schemas'
import type { ForgotPasswordInput, LoginInput, SignUpInput } from '../features/auth/types'

type AuthLayoutProps = {
  eyebrow: string
  title: string
  description: string
  children: ReactNode
}

const authButtonClass = `button button--${authSite.theme} button--full`
const authAvatarTone = authSite.key === 'workly' ? 'mint' : authSite.key === 'bite' ? 'peach' : 'lilac'

function AuthLayout({ eyebrow, title, description, children }: AuthLayoutProps) {
  return (
    <main className={`auth-page auth-page--${authSite.key}`}>
      <section className="auth-panel">
        <Link to="/" className="auth-logo"><span>◉</span> {authSite.brand.toLowerCase()}</Link>
        <div className="auth-panel__content">
          <p className={`eyebrow eyebrow--${authSite.theme}`}><Sparkles size={14} /> {eyebrow}</p>
          <h1>{title}</h1>
          <p className="auth-intro">{description}</p>
          {children}
        </div>
        <p className="auth-legal">Protected by thoughtful design and an API-ready auth flow.</p>
      </section>
      <aside className="auth-art" aria-label="A calm abstract illustration">
        <div className="auth-art__glow auth-art__glow--one" />
        <div className="auth-art__glow auth-art__glow--two" />
        <motion.div className="auth-art__quote" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.6 }}>
          <span className="quote-star">✦</span>
          <p>“{authSite.auth.quote}”</p>
          <span>— {authSite.auth.quoteAttribution}</span>
        </motion.div>
        <motion.div className="auth-art__card auth-art__card--one" animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}><span className={`avatar avatar--${authAvatarTone}`}>◎</span><span><small>{authSite.auth.firstCardLabel}</small><strong>{authSite.auth.firstCardValue}</strong></span></motion.div>
        <motion.div className="auth-art__card auth-art__card--two" animate={{ y: [0, 10, 0], rotate: [0, -2, 0] }} transition={{ repeat: Infinity, duration: 5.2, ease: 'easeInOut', delay: 0.2 }}><CheckCircle2 size={20} /><span><small>{authSite.auth.secondCardLabel}</small><strong>{authSite.auth.secondCardValue}</strong></span></motion.div>
      </aside>
    </main>
  )
}

function FormAlert({ children }: { children: ReactNode }) {
  return <div className="form-alert" role="alert" aria-live="polite">{children}</div>
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? <small id={id} className="field-error">{message}</small> : null
}

function applyFieldErrors<T extends Record<string, unknown>>(error: unknown, setError: UseFormSetError<T>) {
  if (!(error instanceof ApiError) || !error.fieldErrors) return
  Object.entries(error.fieldErrors).forEach(([field, message]) => setError(field as never, { type: 'server', message }))
}

function PasswordField({ label, error, errorId, registration, autoComplete = 'current-password' }: { label: string; error?: string; errorId: string; registration: UseFormRegisterReturn; autoComplete?: string }) {
  const [visible, setVisible] = useState(false)
  return <label className="form-field"><span>{label}</span><div className="password-wrap"><input type={visible ? 'text' : 'password'} autoComplete={autoComplete} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} aria-errormessage={error ? errorId : undefined} {...registration} /><button type="button" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible((value) => !value)}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button></div><FieldError id={errorId} message={error} /></label>
}

export function LoginPage() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [formError, setFormError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm<LoginInput>({ resolver: zodResolver(loginSchema), mode: 'onBlur' })
  const redirectTo = (location.state as { from?: string } | null)?.from || '/account'
  if (isAuthenticated) return <Navigate to="/account" replace />

  const onSubmit = async (values: LoginInput) => {
    setFormError('')
    try {
      await login(values)
      navigate(redirectTo, { replace: true })
    } catch (error) {
      applyFieldErrors(error, setError)
      setFormError(error instanceof ApiError ? error.message : 'Unable to sign in. Please try again.')
    }
  }

  return (
    <AuthLayout eyebrow={`Welcome back to ${authSite.brand}`} title={authSite.auth.loginTitle} description={authSite.auth.loginDescription}>
      <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        {formError && <FormAlert>{formError}</FormAlert>}
        <label className="form-field"><span>Email</span><div className="input-icon"><Mail size={18} /><input type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'login-email-error' : undefined} aria-errormessage={errors.email ? 'login-email-error' : undefined} {...register('email')} /></div><FieldError id="login-email-error" message={errors.email?.message} /></label>
        <PasswordField label="Password" error={errors.password?.message} errorId="login-password-error" registration={register('password')} />
        <div className="form-row"><label className="checkbox-field"><input type="checkbox" /> <span>Remember me</span></label><Link to="/forgot-password">Forgot password?</Link></div>
        <button className={authButtonClass} disabled={isSubmitting}>{isSubmitting ? 'Signing you in…' : <>Log in <ArrowRight size={17} /></>}</button>
        <p className="form-switch">New to {authSite.brand}? <Link to="/sign-up">Create an account</Link></p>
        <p className="demo-note"><ShieldCheck size={15} /> Demo: <b>demo@orbit.test</b> / <b>Welcome123!</b></p>
      </form>
    </AuthLayout>
  )
}

type SignUpValues = SignUpInput & { terms: true }

export function SignUpPage() {
  const { signUp, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [formError, setFormError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm<SignUpValues>({ resolver: zodResolver(signUpSchema), mode: 'onBlur' })
  if (isAuthenticated) return <Navigate to="/account" replace />

  const onSubmit = async ({ terms: _terms, ...values }: SignUpValues) => {
    setFormError('')
    try {
      await signUp(values)
      navigate('/account', { replace: true })
    } catch (error) {
      applyFieldErrors(error, setError)
      setFormError(error instanceof ApiError ? error.message : 'Unable to create your account. Please try again.')
    }
  }

  return (
    <AuthLayout eyebrow={`Start with ${authSite.brand}`} title={authSite.auth.signUpTitle} description={authSite.auth.signUpDescription}>
      <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        {formError && <FormAlert>{formError}</FormAlert>}
        <label className="form-field"><span>Full name</span><input type="text" autoComplete="name" placeholder="Taylor Morgan" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'signup-name-error' : undefined} aria-errormessage={errors.name ? 'signup-name-error' : undefined} {...register('name')} /><FieldError id="signup-name-error" message={errors.name?.message} /></label>
        <label className="form-field"><span>Email</span><div className="input-icon"><Mail size={18} /><input type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'signup-email-error' : undefined} aria-errormessage={errors.email ? 'signup-email-error' : undefined} {...register('email')} /></div><FieldError id="signup-email-error" message={errors.email?.message} /></label>
        <PasswordField label="Create password" error={errors.password?.message} errorId="signup-password-error" registration={register('password')} autoComplete="new-password" />
        <label className="checkbox-field checkbox-field--terms"><input type="checkbox" aria-invalid={Boolean(errors.terms)} aria-describedby={errors.terms ? 'signup-terms-error' : undefined} aria-errormessage={errors.terms ? 'signup-terms-error' : undefined} {...register('terms')} /><span>I agree to the <a href="#terms">terms</a> and <a href="#privacy">privacy note</a>.</span></label>
        <FieldError id="signup-terms-error" message={errors.terms?.message} />
        <button className={authButtonClass} disabled={isSubmitting}>{isSubmitting ? 'Creating your account…' : <>Create account <ArrowRight size={17} /></>}</button>
        <p className="form-switch">Already have an account? <Link to="/login">Log in</Link></p>
      </form>
    </AuthLayout>
  )
}

export function ForgotPasswordPage() {
  const [formError, setFormError] = useState('')
  const [success, setSuccess] = useState<{ message: string; resetUrl?: string } | null>(null)
  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm<ForgotPasswordInput>({ resolver: zodResolver(forgotPasswordSchema), mode: 'onBlur' })
  const onSubmit = async (values: ForgotPasswordInput) => {
    setFormError('')
    try {
      setSuccess(await authApi.forgotPassword(values))
    } catch (error) {
      applyFieldErrors(error, setError)
      setFormError(error instanceof ApiError ? error.message : 'Unable to request a reset. Please try again.')
    }
  }

  return (
    <AuthLayout eyebrow={`${authSite.brand} password help`} title={`Let’s get you back into ${authSite.brand}.`} description="Enter your email and we will send instructions if an account exists for it.">
      {success ? (
        <div className="success-panel"><CheckCircle2 /><h2>Check your inbox</h2><p>{success.message}</p>{success.resetUrl && <Link className={authButtonClass} to={success.resetUrl}>Open demo reset link <ArrowRight size={17} /></Link>}<Link className="text-link" to="/login"><ArrowLeft size={16} /> Back to log in</Link></div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          {formError && <FormAlert>{formError}</FormAlert>}
          <label className="form-field"><span>Email</span><div className="input-icon"><Mail size={18} /><input type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'forgot-email-error' : undefined} aria-errormessage={errors.email ? 'forgot-email-error' : undefined} {...register('email')} /></div><FieldError id="forgot-email-error" message={errors.email?.message} /></label>
          <button className={authButtonClass} disabled={isSubmitting}>{isSubmitting ? 'Sending instructions…' : <>Send reset instructions <ArrowRight size={17} /></>}</button>
          <Link className="text-link back-link" to="/login"><ArrowLeft size={16} /> Back to log in</Link>
        </form>
      )}
    </AuthLayout>
  )
}

type ResetValues = { password: string; confirmPassword: string }

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') || ''
  const [formError, setFormError] = useState(token ? '' : 'This reset link is missing a token. Request a new one to continue.')
  const [complete, setComplete] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm<ResetValues>({ resolver: zodResolver(resetPasswordSchema), mode: 'onBlur' })
  const onSubmit = async (values: ResetValues) => {
    setFormError('')
    try {
      await authApi.resetPassword({ token, password: values.password })
      setComplete(true)
    } catch (error) {
      applyFieldErrors(error, setError)
      setFormError(error instanceof ApiError ? error.message : 'Unable to reset your password. Please try again.')
    }
  }

  return (
    <AuthLayout eyebrow={`${authSite.brand} security`} title="Choose a new password." description="Use a strong password you have not used elsewhere.">
      {complete ? (
        <div className="success-panel"><CheckCircle2 /><h2>Password reset</h2><p>Your password has been reset. You can now sign in using your new password.</p><Link className={authButtonClass} to="/login">Continue to log in <ArrowRight size={17} /></Link></div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          {formError && <FormAlert>{formError}</FormAlert>}
          <PasswordField label="New password" error={errors.password?.message} errorId="reset-password-error" registration={register('password')} autoComplete="new-password" />
          <PasswordField label="Confirm new password" error={errors.confirmPassword?.message} errorId="reset-confirm-password-error" registration={register('confirmPassword')} autoComplete="new-password" />
          <p className="password-guidance"><LockKeyhole size={15} /> At least 8 characters, an uppercase letter, and a number.</p>
          <button className={authButtonClass} disabled={isSubmitting || !token}>{isSubmitting ? 'Resetting password…' : <>Reset password <ArrowRight size={17} /></>}</button>
          <Link className="text-link back-link" to="/forgot-password"><ArrowLeft size={16} /> Request a new link</Link>
        </form>
      )}
    </AuthLayout>
  )
}

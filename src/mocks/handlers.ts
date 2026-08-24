import { delay, http, HttpResponse } from 'msw'
import type { User } from '../features/auth/types'

const apiBase = import.meta.env.VITE_API_BASE_URL || '/api'
const publicForgotMessage = 'If an account exists for that email, we have sent reset instructions.'
const apiMode = import.meta.env.VITE_API_MODE || (import.meta.env.DEV ? 'mock' : 'remote')

let sessionUser: User | null = null
const users = new Map<string, { user: User; password: string }>([
  [
    'demo@orbit.test',
    {
      user: { id: 'demo-user', name: 'Taylor Morgan', email: 'demo@orbit.test', initials: 'TM' },
      password: 'Welcome123!',
    },
  ],
])

function error(status: number, code: string, message: string, fieldErrors?: Record<string, string>) {
  return HttpResponse.json({ code, message, fieldErrors }, { status })
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

export const handlers = [
  http.post(`${apiBase}/auth/sign-up`, async ({ request }) => {
    await delay(520)
    const input = (await request.json()) as { name: string; email: string; password: string }
    const email = input.email.toLowerCase()
    if (users.has(email)) return error(409, 'EMAIL_TAKEN', 'An account already exists for this email.', { email: 'Try signing in instead.' })

    const user: User = { id: crypto.randomUUID(), name: input.name, email, initials: initials(input.name) }
    users.set(email, { user, password: input.password })
    sessionUser = user
    return HttpResponse.json({ user }, { status: 201 })
  }),

  http.post(`${apiBase}/auth/login`, async ({ request }) => {
    await delay(460)
    const input = (await request.json()) as { email: string; password: string }
    const account = users.get(input.email.toLowerCase())
    if (!account || account.password !== input.password) {
      return error(401, 'INVALID_CREDENTIALS', 'That email and password combination is not recognised.')
    }
    sessionUser = account.user
    return HttpResponse.json({ user: account.user })
  }),

  http.post(`${apiBase}/auth/forgot-password`, async ({ request }) => {
    await delay(420)
    const input = (await request.json()) as { email: string; redirectUrl?: string }
    if (input.email.toLowerCase().startsWith('rate')) {
      return error(429, 'RATE_LIMITED', 'Too many reset attempts. Please wait a minute and try again.')
    }
    const resetUrl = new URL(input.redirectUrl || '/reset-password', window.location.origin)
    resetUrl.searchParams.set('token', 'demo-reset-token')
    return HttpResponse.json({
      message: publicForgotMessage,
      ...(import.meta.env.DEV && apiMode === 'mock'
        ? { resetUrl: `${resetUrl.pathname}${resetUrl.search}` }
        : {}),
    })
  }),

  http.post(`${apiBase}/auth/reset-password`, async ({ request }) => {
    await delay(460)
    const input = (await request.json()) as { token: string; password: string }
    if (input.token !== 'demo-reset-token') {
      return error(400, 'INVALID_RESET_TOKEN', 'This reset link is invalid or has expired. Request a new one to continue.')
    }
    const demo = users.get('demo@orbit.test')
    if (demo) users.set('demo@orbit.test', { ...demo, password: input.password })
    return HttpResponse.json({ message: 'Your password has been reset. You can now sign in.' })
  }),

  http.get(`${apiBase}/auth/me`, async () => {
    await delay(240)
    if (!sessionUser) return error(401, 'UNAUTHENTICATED', 'Sign in to access this page.')
    return HttpResponse.json({ user: sessionUser })
  }),

  http.post(`${apiBase}/auth/logout`, async () => {
    await delay(180)
    sessionUser = null
    return new HttpResponse(null, { status: 204 })
  }),
]

import { request } from '../../lib/api'
import type {
  AuthResponse,
  ForgotPasswordInput,
  ForgotPasswordResponse,
  LoginInput,
  ResetPasswordInput,
  SignUpInput,
} from './types'

function resetRedirectUrl() {
  return new URL('/reset-password', window.location.origin).toString()
}

export const authApi = {
  signUp: (input: SignUpInput) => request<AuthResponse>('/auth/sign-up', { method: 'POST', body: input }),
  login: (input: LoginInput) => request<AuthResponse>('/auth/login', { method: 'POST', body: input }),
  forgotPassword: (input: ForgotPasswordInput) =>
    request<ForgotPasswordResponse>('/auth/forgot-password', {
      method: 'POST',
      body: { ...input, redirectUrl: resetRedirectUrl() },
    }),
  resetPassword: (input: ResetPasswordInput) =>
    request<{ message: string }>('/auth/reset-password', { method: 'POST', body: input }),
  me: () => request<AuthResponse>('/auth/me'),
  logout: () => request<void>('/auth/logout', { method: 'POST' }),
}

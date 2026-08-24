export type User = {
  id: string
  name: string
  email: string
  initials: string
}

export type AuthResponse = { user: User }

export type LoginInput = {
  email: string
  password: string
}

export type SignUpInput = LoginInput & {
  name: string
}

export type ForgotPasswordInput = {
  email: string
}

export type ResetPasswordInput = {
  token: string
  password: string
}

export type ForgotPasswordResponse = {
  message: string
  resetUrl?: string
}

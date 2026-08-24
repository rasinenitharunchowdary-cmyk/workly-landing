import { describe, expect, it } from 'vitest'
import { forgotPasswordSchema, loginSchema, resetPasswordSchema, signUpSchema } from './schemas'

describe('authentication validation', () => {
  it('accepts a complete sign-up payload', () => {
    expect(signUpSchema.safeParse({
      name: 'Taylor Morgan',
      email: 'taylor@example.com',
      password: 'Welcome123',
      terms: true,
    }).success).toBe(true)
  })

  it('rejects a weak password and missing terms', () => {
    const result = signUpSchema.safeParse({
      name: 'Taylor',
      email: 'taylor@example.com',
      password: 'password',
      terms: false,
    })
    expect(result.success).toBe(false)
  })

  it('uses a generic valid-email requirement for recovery', () => {
    expect(forgotPasswordSchema.safeParse({ email: 'not-an-email' }).success).toBe(false)
    expect(forgotPasswordSchema.safeParse({ email: 'hello@example.com' }).success).toBe(true)
  })

  it('requires matching reset passwords', () => {
    expect(resetPasswordSchema.safeParse({ password: 'Welcome123', confirmPassword: 'Different123' }).success).toBe(false)
    expect(resetPasswordSchema.safeParse({ password: 'Welcome123', confirmPassword: 'Welcome123' }).success).toBe(true)
  })

  it('permits a login attempt with an email and entered password', () => {
    expect(loginSchema.safeParse({ email: 'demo@orbit.test', password: 'anything' }).success).toBe(true)
  })
})

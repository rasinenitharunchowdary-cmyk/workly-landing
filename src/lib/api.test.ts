import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { request } from './api'

describe('request client', () => {
  beforeEach(() => {
    vi.stubGlobal('window', { setTimeout, clearTimeout })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('sends JSON with cookie credentials', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ user: { id: '1' } }), { status: 200, headers: { 'Content-Type': 'application/json' } }))
    vi.stubGlobal('fetch', fetchMock)

    await expect(request<{ user: { id: string } }>('/auth/login', { method: 'POST', body: { email: 'demo@orbit.test' } }))
      .resolves.toEqual({ user: { id: '1' } })
    expect(fetchMock).toHaveBeenCalledWith('/api/auth/login', expect.objectContaining({
      method: 'POST',
      credentials: 'include',
      body: JSON.stringify({ email: 'demo@orbit.test' }),
    }))
  })

  it('normalizes field errors from an API response', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({
      code: 'EMAIL_TAKEN',
      message: 'An account already exists for this email.',
      fieldErrors: { email: 'Try signing in instead.' },
    }), { status: 409, headers: { 'Content-Type': 'application/json' } })))

    await expect(request('/auth/sign-up', { method: 'POST', body: {} })).rejects.toMatchObject({
      status: 409,
      code: 'EMAIL_TAKEN',
      fieldErrors: { email: 'Try signing in instead.' },
    })
  })
})

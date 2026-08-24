export type FieldErrors = Record<string, string>

export class ApiError extends Error {
  readonly status: number
  readonly code: string
  readonly fieldErrors?: FieldErrors

  constructor({
    status,
    code,
    message,
    fieldErrors,
  }: {
    status: number
    code: string
    message: string
    fieldErrors?: FieldErrors
  }) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.fieldErrors = fieldErrors
  }
}

type RequestOptions = Omit<RequestInit, 'body' | 'headers' | 'signal'> & {
  body?: unknown
  headers?: HeadersInit
  timeoutMs?: number
}

type ErrorBody = {
  code?: string
  message?: string
  fieldErrors?: FieldErrors
}

const configuredApiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim()
const apiBaseUrl = (configuredApiBaseUrl || '/api').replace(/\/$/, '')
const apiMode = import.meta.env.VITE_API_MODE || (import.meta.env.DEV ? 'mock' : 'remote')
const defaultTimeout = Number(import.meta.env.VITE_REQUEST_TIMEOUT_MS || 12000)

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  if (import.meta.env.PROD && apiMode === 'remote' && !configuredApiBaseUrl) {
    throw new ApiError({
      status: 503,
      code: 'API_NOT_CONFIGURED',
      message:
        'Authentication is not configured for this deployment yet. Connect a production API in Netlify environment settings and redeploy.',
    })
  }

  const controller = new AbortController()
  let timedOut = false
  const timeoutId = window.setTimeout(() => {
    timedOut = true
    controller.abort()
  }, options.timeoutMs ?? defaultTimeout)

  try {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      ...options,
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        ...(options.body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...options.headers,
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      signal: controller.signal,
    })

    if (response.status === 204) {
      return undefined as T
    }

    const contentType = response.headers.get('content-type') || ''
    const body = (contentType.includes('application/json')
      ? await response.json().catch(() => ({}))
      : {}) as T & ErrorBody
    if (!response.ok) {
      throw new ApiError({
        status: response.status,
        code: body.code || 'REQUEST_FAILED',
        message: body.message || 'Something went wrong. Please try again.',
        fieldErrors: body.fieldErrors,
      })
    }

    if (!contentType.includes('application/json')) {
      throw new ApiError({
        status: response.status,
        code: 'INVALID_API_RESPONSE',
        message: 'The service returned an unexpected response. Please try again later.',
      })
    }

    return body
  } catch (error) {
    if (error instanceof ApiError) throw error
    if (timedOut || (error instanceof DOMException && error.name === 'AbortError')) {
      throw new ApiError({
        status: 408,
        code: 'REQUEST_TIMEOUT',
        message: 'The request took too long. Check your connection and try again.',
      })
    }
    throw new ApiError({
      status: 0,
      code: 'NETWORK_ERROR',
      message: 'We could not reach the service. Please try again.',
    })
  } finally {
    window.clearTimeout(timeoutId)
  }
}

# Authentication API contract

All requests are JSON and are made with `credentials: 'include'`, so a production server can issue an HttpOnly session cookie without exposing it to JavaScript.

| Endpoint | Request | Success | Expected error |
| --- | --- | --- | --- |
| `POST /auth/sign-up` | `{ name, email, password }` | `201 { user }` | `422` field errors, `409` existing email |
| `POST /auth/login` | `{ email, password }` | `200 { user }` | `401 INVALID_CREDENTIALS` |
| `POST /auth/forgot-password` | `{ email }` | `200 { message }` | Always return the same public message |
| `POST /auth/reset-password` | `{ token, password }` | `200 { message }` | `400` invalid/expired token |
| `GET /auth/me` | — | `200 { user }` | `401 UNAUTHENTICATED` |
| `POST /auth/logout` | — | `204` | `401` if no usable session |

The request client creates an `AbortController` timeout, normalizes errors, and deliberately avoids logging passwords or tokens. Page components only invoke `authApi`; they never call `fetch` themselves. MSW supplies a local implementation of this contract in development so the API path remains testable before a backend is available.

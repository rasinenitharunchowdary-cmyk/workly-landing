# Orbit landing collection

Three original, responsive implementations shaped by the supplied Landing Page Web UI Kit Figma canvas:

- **Workly** (`/`) — Job Finder-inspired, calm mint UI
- **Violet** (`/money`) — Digital Money-inspired fintech UI
- **Bite** (`/food`) — Food Delivery-inspired warm coral UI

The suite includes Login, Sign Up, Forgot Password, Reset Password, a protected account route, route transitions, responsive navigation, interactive page controls, keyboard-friendly forms, and reduced-motion support.

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`. The local mock API is intentional: it lets reviewers exercise realistic loading, validation, failure, session, and reset states without credentials or a backend being included in the task. It can run only in development; production builds bypass it and default to the configured real API base URL.

Demo credentials: `demo@orbit.test` / `Welcome123!`

## API integration, in plain language

The frontend does not put backend logic inside the page components. Every auth form follows one predictable flow:

`form → Zod validation → auth API module → typed request client → REST API → React Query mutation → UI / redirect`

In mock mode, [MSW](https://mswjs.io/) intercepts the same browser `fetch` requests a real server would receive. To connect a real backend, set `VITE_API_MODE=remote`, point `VITE_API_BASE_URL` to it, and retain the endpoint shapes in [API_CONTRACT.md](./API_CONTRACT.md). Do not place passwords, private API keys, or service-role keys in `VITE_*` variables.

## Netlify deployment

`netlify.toml` builds the Vite app with Node `22.23.1`, publishes `dist`, and supports direct visits to client-side routes. The current project intentionally has no production auth service or credentials. Until a real API is configured, `/api/*` responds with a clear JSON `API_NOT_CONFIGURED` error instead of accidentally returning the SPA page. In Netlify, add only public build-time values such as:

```text
VITE_API_MODE=remote
VITE_API_BASE_URL=https://your-api.example.com
VITE_REQUEST_TIMEOUT_MS=12000
```

Then redeploy. Do not put private keys in `VITE_*`; they are embedded in the browser bundle.

## Three standalone landing sites

The repository also builds each product as an independent site with its own landing page and branded auth routes:

| Build | Landing | Auth routes |
| --- | --- | --- |
| `npm run build:workly` | Workly Job Finder | `/login`, `/sign-up`, `/forgot-password`, `/reset-password`, `/account` |
| `npm run build:violet` | Violet Digital Money | `/login`, `/sign-up`, `/forgot-password`, `/reset-password`, `/account` |
| `npm run build:bite` | Bite Food Delivery | `/login`, `/sign-up`, `/forgot-password`, `/reset-password`, `/account` |

Each build uses its matching tracked `.env.<brand>` file, sets `VITE_SITE_VARIANT`, removes cross-product navigation, and gives the auth copy, illustration, logo, colors, and reset callback the matching brand. In Netlify, set the same `VITE_SITE_VARIANT` build variable on each standalone project for future CI builds.

## Verification

```bash
npm run build
npm run test
```

## Production auth handoff

The demo is a frontend integration simulator, not an identity provider. A production API should use HTTPS-only HttpOnly, Secure, SameSite cookies; server-side password hashing (Argon2id or bcrypt); expiring one-time reset tokens; CSRF protection; rate limiting; CORS allowlists; and generic forgot-password responses to avoid account enumeration. For the three standalone domains, allowlist each exact origin and its `/reset-password` callback; never trust an arbitrary redirect URL from the browser.

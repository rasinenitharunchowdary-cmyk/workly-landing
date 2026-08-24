# Review handoff — Orbit landing collection

The implementation lives one directory above this handoff note.

## Start it

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Implemented routes

| Route | Purpose |
| --- | --- |
| `/` | Workly — Job Finder-inspired mint landing page |
| `/money` | Violet — Digital Money-inspired lavender landing page |
| `/food` | Bite — Food Delivery-inspired coral landing page |
| `/login` | Login with validation and API error states |
| `/sign-up` | Sign-up with terms and password-strength validation |
| `/forgot-password` | Generic anti-enumeration recovery response |
| `/reset-password?token=demo-reset-token` | Reset-password flow |
| `/account` | Protected route driven by `GET /auth/me` |

## Demo authentication

- Email: `demo@orbit.test`
- Password: `Welcome123!`

The default local API mode is `mock`, using MSW to exercise the same typed REST requests a backend would receive. It deliberately models loading, invalid credentials, duplicate emails, rate limits, sessions, and reset-token failure. The mock is development-only; production builds bypass it and use the configured real API base URL. Set `VITE_API_MODE=remote` and `VITE_API_BASE_URL` for a real API.

## Review checks completed

- `npm run build` passes.
- `npm run test` passes (7 tests).
- Browser-verified: login → protected account → logout; forgot/reset password; job search/save; annual billing toggle; food filters/basket; desktop and mobile navigation.
- Production dependency audit: `npm audit --omit=dev` reports no vulnerabilities.

See `README.md` and `API_CONTRACT.md` in the project root for the frontend-to-backend integration guide and production security handoff.

## Standalone review URLs

Each product now has its own Netlify project, landing page, and brand-specific auth route set:

| Product | Landing | Auth routes |
| --- | --- | --- |
| Workly | https://tharun-workly-auth.netlify.app | `/login`, `/sign-up`, `/forgot-password`, `/reset-password`, `/account` |
| Violet | https://tharun-violet-auth.netlify.app | `/login`, `/sign-up`, `/forgot-password`, `/reset-password`, `/account` |
| Bite | https://tharun-bite-auth.netlify.app | `/login`, `/sign-up`, `/forgot-password`, `/reset-password`, `/account` |

The standalone builds remove cross-product navigation and use the matching brand's logo, colours, copy, animated auth illustration, and reset-password callback URL. All direct auth-route visits were verified after production deployment. A real backend URL remains necessary for live sign-in, sign-up, and password-reset email delivery; the production forms state that configuration requirement clearly rather than simulating real credentials.

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './features/auth/AuthProvider'
import { standaloneSite } from './lib/site'

const JobLanding = lazy(() => import('./pages/JobLanding').then(({ JobLanding }) => ({ default: JobLanding })))
const MoneyLanding = lazy(() => import('./pages/MoneyLanding').then(({ MoneyLanding }) => ({ default: MoneyLanding })))
const FoodLanding = lazy(() => import('./pages/FoodLanding').then(({ FoodLanding }) => ({ default: FoodLanding })))
const LoginPage = lazy(() => import('./pages/AuthPages').then(({ LoginPage }) => ({ default: LoginPage })))
const SignUpPage = lazy(() => import('./pages/AuthPages').then(({ SignUpPage }) => ({ default: SignUpPage })))
const ForgotPasswordPage = lazy(() => import('./pages/AuthPages').then(({ ForgotPasswordPage }) => ({ default: ForgotPasswordPage })))
const ResetPasswordPage = lazy(() => import('./pages/AuthPages').then(({ ResetPasswordPage }) => ({ default: ResetPasswordPage })))
const AccountPage = lazy(() => import('./pages/AccountPage').then(({ AccountPage }) => ({ default: AccountPage })))
const NotFoundPage = lazy(() => import('./pages/NotFound').then(({ NotFoundPage }) => ({ default: NotFoundPage })))

function PageTransition({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion()
  return <motion.div initial={reducedMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

function RouteLoading() {
  return <main className="route-loading"><span className="route-loading__orb" /> Loading your orbit…</main>
}

function RequireAuth() {
  const { isChecking, isAuthenticated } = useAuth()
  const location = useLocation()
  if (isChecking) return <RouteLoading />
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function LandingPage() {
  if (standaloneSite?.key === 'violet') return <MoneyLanding />
  if (standaloneSite?.key === 'bite') return <FoodLanding />
  return <JobLanding />
}

export function App() {
  const location = useLocation()
  return <><ScrollToTop /><Suspense fallback={<RouteLoading />}><AnimatePresence mode="wait"><Routes location={location} key={location.pathname}><Route path="/" element={<PageTransition><LandingPage /></PageTransition>} />{!standaloneSite && <><Route path="/money" element={<PageTransition><MoneyLanding /></PageTransition>} /><Route path="/food" element={<PageTransition><FoodLanding /></PageTransition>} /></>}{standaloneSite && <><Route path="/money" element={<Navigate to="/" replace />} /><Route path="/food" element={<Navigate to="/" replace />} /></>}<Route path="/login" element={<PageTransition><LoginPage /></PageTransition>} /><Route path="/sign-up" element={<PageTransition><SignUpPage /></PageTransition>} /><Route path="/forgot-password" element={<PageTransition><ForgotPasswordPage /></PageTransition>} /><Route path="/reset-password" element={<PageTransition><ResetPasswordPage /></PageTransition>} /><Route element={<RequireAuth />}><Route path="/account" element={<PageTransition><AccountPage /></PageTransition>} /></Route><Route path="*" element={<PageTransition><NotFoundPage /></PageTransition>} /></Routes></AnimatePresence></Suspense></>
}

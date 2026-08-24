import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import { AuthProvider } from './features/auth/AuthProvider'
import { standaloneSite } from './lib/site'
import './styles.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
  },
})

const apiMode = import.meta.env.VITE_API_MODE || (import.meta.env.DEV ? 'mock' : 'remote')

if (standaloneSite) {
  document.title = `${standaloneSite.brand} — A thoughtful next step`
  document.querySelector('meta[name="description"]')?.setAttribute('content', standaloneSite.seoDescription)
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    'content',
    standaloneSite.theme === 'mint' ? '#1dbb6d' : standaloneSite.theme === 'coral' ? '#f6534b' : '#8e72ec',
  )
}

async function enableMocking() {
  if (!import.meta.env.DEV || apiMode !== 'mock') return
  const { worker } = await import('./mocks/browser')
  return worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: { url: '/mockServiceWorker.js' },
  })
}

enableMocking().finally(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AuthProvider>
            <App />
          </AuthProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </StrictMode>,
  )
})

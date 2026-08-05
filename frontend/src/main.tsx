import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import router from '@/app/router.tsx'
import { ThemeProvider } from './app/components/theme-provider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider defaultTheme='light' storageKey='vite-ui-theme' >
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
)

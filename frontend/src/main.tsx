import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import router from '@/app/router.tsx'
import { ThemeProvider } from './app/components/theme-provider'
// import router from './router.tsx'
import './index.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'


const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme='light' storageKey='vite-ui-theme' >
        <RouterProvider router={router} />
      </ThemeProvider>
      <ReactQueryDevtools />  
    </QueryClientProvider>
  </StrictMode>,
)

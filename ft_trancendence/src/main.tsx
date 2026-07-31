import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter , RouterProvider} from 'react-router-dom'
import { App, Menu } from './App';

const router = createBrowserRouter([
	{path: '/', element: <App />},
	{path: '/menu', element: <Menu />}

]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
	<RouterProvider router={router}/>
  </StrictMode>,
)

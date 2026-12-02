import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './globals.css'
import ButterlyShowcase from './components/ButterlyShowcase'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ButterlyShowcase />
  </StrictMode>,
)

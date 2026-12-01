import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './globals.css'
import { TarrowLookbook } from './components/TarrowLookbook'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TarrowLookbook />
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppEn from './AppEn.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppEn />
  </StrictMode>,
)

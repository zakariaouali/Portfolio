import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/orbitron/index.css'
import '@fontsource-variable/space-grotesk/index.css'
import '@fontsource-variable/inter/index.css'
import '@fontsource-variable/alexandria/index.css'
import './styles.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

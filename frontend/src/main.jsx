import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Signup from './components/Signup'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Signup />
  </StrictMode>,
)

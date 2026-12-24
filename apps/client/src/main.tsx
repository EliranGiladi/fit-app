import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'react-toastify/dist/ReactToastify.css'
import { AuthProvider } from './context/Context.tsx'
import { LanguageProvider } from './context/LanguageContext.tsx'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <LanguageProvider>
    <AuthProvider>
      <StrictMode>
        <App />
      </StrictMode>
    </AuthProvider>
  </LanguageProvider>
)

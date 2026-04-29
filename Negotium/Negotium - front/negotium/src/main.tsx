import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import UserInfo from './Contexts/UserInfo.tsx'

createRoot(document.getElementById('root')!).render(
  <UserInfo>
    <BrowserRouter>
      <StrictMode>
        <App />
      </StrictMode>
    </BrowserRouter>
  </UserInfo>
)

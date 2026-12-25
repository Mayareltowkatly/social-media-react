import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import TokenContextProvider from './context/tokenContext.tsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import UserProfileContext from './context/UserProfileContext.tsx'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TokenContextProvider>
      <UserProfileContext>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </UserProfileContext>  
    </TokenContextProvider>
  </StrictMode>,
)


import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Toaster } from 'react-hot-toast'
import CounterContextProvider from './Context/CounterContext.tsx'
import AuthContextProvider from './Context/AuthContext.tsx'
import UserContextProvider from './Context/UserContext.tsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

const queryClient = new QueryClient()
createRoot(document.getElementById('root')!).render(

   
    <>
    
     <Toaster />
      <AuthContextProvider>
    <UserContextProvider>
          <CounterContextProvider>
        <QueryClientProvider client={queryClient}>
         
         <App />
          <ReactQueryDevtools initialIsOpen={false} />
     
        </QueryClientProvider>
        </CounterContextProvider>
       
    
    </UserContextProvider>
     </AuthContextProvider>
    </>

)

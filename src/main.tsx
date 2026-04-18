// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App'
// import { StrictMode } from 'react'
// import { ClerkProvider } from '@clerk/react'



// // import React from 'react'
// import { BrowserRouter } from 'react-router-dom'

// createRoot(document.getElementById('root')! as HTMLElement).render(
//      <StrictMode>
//         <ClerkProvider>
//     <BrowserRouter>
//         <App />
//     </BrowserRouter>
//     </ClerkProvider>
//     </StrictMode>
// )
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { StrictMode } from 'react'
import { ClerkProvider } from '@clerk/react'
import { BrowserRouter } from 'react-router-dom'
import {dark} from '@clerk/themes'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <ClerkProvider appearance={{
            theme:dark,
            Variables:{
                colorPrimary:'#4f39f6',
                colorTextOnPrimaryBackground:"#ffffff"
            }
        }}
        
        publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </ClerkProvider>
    </StrictMode>
)
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { persistor, store } from './redux/store.js'
import { Provider } from 'react-redux'
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { PersistGate } from 'redux-persist/integration/react'
import { PayPalScriptProvider } from "@paypal/react-paypal-js";




const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>  
      <Provider store={store}>
         <PersistGate loading={null} persistor={persistor}>
          
            <App />
         </PersistGate>
          <ReactQueryDevtools initialIsOpen={false}/>
      </Provider>
    </QueryClientProvider>
  </StrictMode>,
)

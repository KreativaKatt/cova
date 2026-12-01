import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import PhoneFrameGate from './PhoneFrameGate'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PhoneFrameGate>
      <App />
    </PhoneFrameGate>
  </React.StrictMode>,
)

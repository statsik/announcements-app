import React from 'react'
import ReactDOM from 'react-dom/client'
import ReactApp from '../src/components/Route/Route.tsx'
import './style.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ReactApp />
  </React.StrictMode>
)
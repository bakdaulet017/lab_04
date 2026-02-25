import React from 'react'
import ReactDOM from 'react-dom/client'
import './style.css'
import { RegistrationForm } from './RegistrationForm'

const rootElement = document.getElementById('app') as HTMLElement

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <RegistrationForm />
  </React.StrictMode>,
)

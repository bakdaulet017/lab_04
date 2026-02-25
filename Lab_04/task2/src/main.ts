import React from 'react'
import ReactDOM from 'react-dom/client'
import './style.css'
import { ArticleManager } from './ArticleManager'

const rootElement = document.getElementById('app') as HTMLElement

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <ArticleManager />
  </React.StrictMode>,
)

import React from 'react'
import ReactDOM from 'react-dom/client'
import { App as CapacitorApp } from '@capacitor/app'
import { registerSW } from 'virtual:pwa-register'
import App from './App'
import './styles.css'

registerSW({ immediate: true })

const appBase = import.meta.env.BASE_URL.replace(/\/$/, '')
const homePath = `${appBase}/home`

CapacitorApp.addListener('backButton', ({ canGoBack }) => {
  if (canGoBack && window.location.pathname !== homePath) {
    window.history.back()
    return
  }
  if (window.location.pathname !== homePath) {
    window.history.pushState({}, '', homePath)
    window.dispatchEvent(new PopStateEvent('popstate'))
  } else {
    CapacitorApp.minimizeApp().catch(() => {})
  }
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

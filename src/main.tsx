import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Aggiornamenti automatici: quando è pubblicata una nuova versione, l'app la carica da sola.
// - ogni volta che l'app torna in primo piano controlla se c'è una versione nuova
// - appena la nuova versione è pronta, la pagina si ricarica (una sola volta)
if ('serviceWorker' in navigator) {
  const hadController = !!navigator.serviceWorker.controller
  let reloaded = false
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloaded) return
    reloaded = true
    window.location.reload()
  })
  const check = () => navigator.serviceWorker.getRegistration().then((r) => r?.update()).catch(() => {})
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check() })
  window.addEventListener('load', check)
}

// video della prima versione (senza sottotitoli): liberano spazio sul telefono
if ('caches' in window) caches.delete('ecb-video').catch(() => {})

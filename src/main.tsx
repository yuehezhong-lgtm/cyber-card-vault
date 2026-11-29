import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { LocaleProvider } from './i18n/locale'
import './styles.css'
import './components/materials.css'
import './components/preferences.css'
import './components/mobile.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LocaleProvider>
      <App />
    </LocaleProvider>
  </StrictMode>,
)

// Native shells ship the full site as local resources.
if (
  import.meta.env.PROD &&
  window.isSecureContext &&
  /^https?:$/.test(location.protocol) &&
  !['appassets.androidplatform.net', 'vault.example'].includes(location.hostname) &&
  'serviceWorker' in navigator
) {
  window.addEventListener(
    'load',
    () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {
        // A private browsing session can still use the current page.
      })
    },
    { once: true },
  )
}

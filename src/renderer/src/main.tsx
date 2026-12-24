import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App'
import { useApp } from './lib/store'
import { withFriendlyErrors } from './lib/errors'
import './styles/app.css'

async function boot(): Promise<void> {
  // Dans Electron, le preload expose window.learn. Dans un navigateur (npm run web), on charge l'API simulée.
  const api = withFriendlyErrors(window.learn ?? (await import('./lib/mockApi')).mockApi)
  document.documentElement.classList.add(`platform-${api.platform}`)
  await useApp.getState().init(api)
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </StrictMode>
  )
}

// Une action qui échoue sans être rattrapée (enregistrer, supprimer…) s'affiche au lieu de passer inaperçue.
// Les annulations volontaires (rendu PDF interrompu, requête abandonnée) restent silencieuses.
window.addEventListener('unhandledrejection', (e) => {
  const err = e.reason as { name?: string; message?: string } | undefined
  if (!err?.message || ['AbortError', 'RenderingCancelledException', 'CanceledError'].includes(err.name ?? '')) return
  useApp.getState().toast(err.message, 'error')
})

// Démarrage impossible (base illisible, moteur arrêté…) : un message plutôt qu'un écran blanc.
boot().catch((e: unknown) => {
  console.error(e)
  const root = document.getElementById('root')!
  const box = document.createElement('div')
  box.className = 'boot-error'
  const title = document.createElement('h1')
  title.textContent = 'Learn n’a pas pu démarrer'
  const detail = document.createElement('p')
  detail.textContent = e instanceof Error ? e.message : String(e)
  const retry = document.createElement('button')
  retry.textContent = 'Réessayer'
  retry.onclick = () => location.reload()
  box.append(title, detail, retry)
  root.replaceChildren(box)
})

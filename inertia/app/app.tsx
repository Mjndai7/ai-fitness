import '~/css/app.css'

import { createRoot } from 'react-dom/client'
import { createInertiaApp } from '@inertiajs/react'

// The app name
const appName = import.meta.env.VITE_APP_NAME || 'MyFitnessBuddy'

// Use Vite's glob import to dynamically load the page components
const loadPage = (pageName: string) => {
  const pages = import.meta.glob('../pages/**/*.tsx')
  const page = pages[`../pages/${pageName}.tsx`]

  if (page) {
    return page().then((module) => module.default)
  }

  return Promise.reject(new Error(`Page not found: ${pageName}`))
}

createInertiaApp({
  progress: { color: '#95E792' },

  title: (title) => `${title} - ${appName}`,

  resolve: (name) => {
    return loadPage(name)
  },

  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />)
  },
})

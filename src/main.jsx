import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const page = window.location.pathname.split('/')[1] || 'home'
const root = document.getElementById('root')
const app = <StrictMode><App initialPage={page} /></StrictMode>
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)

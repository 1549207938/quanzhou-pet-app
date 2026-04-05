import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// 使用 HashRouter 替代 BrowserRouter，可以彻底解决静态托管环境（如 Vercel, Github Pages）下的 404 刷新问题
import { HashRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)

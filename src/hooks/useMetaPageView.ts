import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Dispara `PageView` do Meta Pixel a cada troca de rota da SPA.
 * A primeira carga já é contada pelo snippet em index.html, então só rotas
 * diferentes da inicial disparam (seguro também com StrictMode).
 */
export function useMetaPageView() {
  const { pathname } = useLocation()
  const lastPath = useRef(pathname)

  useEffect(() => {
    if (pathname === lastPath.current) return
    lastPath.current = pathname
    window.fbq?.('track', 'PageView')
  }, [pathname])
}

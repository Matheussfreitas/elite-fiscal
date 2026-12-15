import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { EBOOK } from '../data/ebook'

/** Dispara o download do e-book e redireciona para a home (sem UI). */
export default function EbookDownload() {
  const navigate = useNavigate()
  const started = useRef(false)

  useEffect(() => {
    if (started.current) return
    started.current = true

    const link = document.createElement('a')
    link.href = EBOOK.file
    link.download = EBOOK.downloadName
    document.body.appendChild(link)
    link.click()
    link.remove()

    navigate(EBOOK.redirectTo, { replace: true })
  }, [navigate])

  return null
}

import type { Lead } from '../design-system'

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const

/** UTMs da URL atual (vazias quando ausentes). */
export function getUtms(): Record<(typeof UTM_KEYS)[number], string> {
  const params = new URLSearchParams(window.location.search)
  return Object.fromEntries(UTM_KEYS.map((k) => [k, params.get(k) ?? ''])) as Record<(typeof UTM_KEYS)[number], string>
}

/**
 * Grava o lead na planilha via Google Apps Script (POST form-urlencoded).
 * `no-cors` deixa a resposta opaca: sucesso = sem erro de rede.
 */
export async function sendLeadToSheet(url: string, { name, email, whatsapp }: Lead) {
  await fetch(url, {
    method: 'POST',
    mode: 'no-cors',
    body: new URLSearchParams({ nome: name, email, whatsapp, ...getUtms() }),
  })
}

/** Dispara o Lead no Meta Pixel e o evento no GTM (Google Analytics). */
export function trackLead(gtmEvent: string) {
  window.fbq?.('track', 'Lead')
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: gtmEvent })
}

export {}

declare global {
  interface Window {
    /** Google Tag Manager data layer. */
    dataLayer?: Record<string, unknown>[]
    /** Meta Pixel (snippet em index.html). */
    fbq?: (...args: unknown[]) => void
  }
}

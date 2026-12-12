/** Stili condivisi delle pagine pubbliche. */
export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
export const btnPrimary = `inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-deep disabled:opacity-50 ${focusRing}`
export const btnSecondary = `inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-5 py-3 font-semibold text-ink transition-colors hover:border-brand hover:text-brand ${focusRing}`
export const btnLight = `inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-ink transition-colors hover:bg-signal-soft ${focusRing}`
export const btnOnDark = `inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-5 py-3 font-semibold text-white transition-colors hover:border-white hover:bg-white/5 ${focusRing}`
export const fieldClass = `mt-1.5 w-full rounded-lg border border-[#b8c6d4] bg-white px-3.5 py-3 text-base text-ink placeholder:text-[#64748b] ${focusRing}`
export const linkClass = `font-medium text-brand underline underline-offset-2 hover:text-brand-deep ${focusRing}`
export const container = "mx-auto w-full max-w-6xl px-5 md:px-8"

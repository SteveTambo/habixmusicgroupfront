export const SUPPORT_PRESETS = [5, 10, 25] as const
export const SUPPORT_MIN_USDC = 1
export const SUPPORT_MAX_USDC = 500

export function supportAmountError() {
  return `Enter an amount from ${SUPPORT_MIN_USDC} to ${SUPPORT_MAX_USDC} USDC, with at most two decimal places.`
}

export function parseSupportAmount(value: unknown): number | null {
  const raw = typeof value === 'number' ? String(value) : typeof value === 'string' ? value.trim() : null
  if (raw === null || !/^\d+(\.\d{1,2})?$/.test(raw)) return null
  const amount = Number(raw)
  if (!Number.isFinite(amount) || amount < SUPPORT_MIN_USDC || amount > SUPPORT_MAX_USDC) return null
  return amount
}

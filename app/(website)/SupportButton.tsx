'use client'

import dynamic from 'next/dynamic'
import {useEffect, useRef, useState} from 'react'

import {parseSupportAmount, SUPPORT_PRESETS, supportAmountError} from '@/app/support/amounts'

const SupportQr = dynamic(() => import('./SupportQr'), {ssr: false})

interface SupportBreakdown {
  netAmount: number
  vatAmount: number
  transactionFee: number
  total: number
  currency: 'USDC'
}

interface SupportIntent {
  intentId: string
  expiresAt: string
  breakdown: SupportBreakdown
}

const usdc = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function formatUsdc(amount: number) {
  return `${usdc.format(amount)} USDC`
}

export default function SupportButton() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const requestId = useRef(0)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [amount, setAmount] = useState('')
  const [intent, setIntent] = useState<SupportIntent | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (dialogOpen && !dialog.open) dialog.showModal()
    if (!dialogOpen && dialog.open) dialog.close()
  }, [dialogOpen])

  function resetDialog() {
    requestId.current += 1
    setDialogOpen(false)
    setAmount('')
    setIntent(null)
    setLoading(false)
    setError(null)
  }

  async function createIntent() {
    const supportAmount = parseSupportAmount(amount)
    if (supportAmount === null) {
      setError(supportAmountError())
      return
    }

    const id = requestId.current + 1
    requestId.current = id
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/support', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify({amount: supportAmount}),
      })
      const body: unknown = await response.json()
      if (id !== requestId.current) return
      if (
        !response.ok ||
        !body ||
        typeof body !== 'object' ||
        !('intentId' in body) ||
        typeof body.intentId !== 'string' ||
        !('breakdown' in body)
      ) {
        const message =
          body && typeof body === 'object' && 'error' in body && typeof body.error === 'string'
            ? body.error
            : 'Support checkout is unavailable right now.'
        setError(message)
        return
      }
      setIntent(body as SupportIntent)
    } catch {
      if (id !== requestId.current) return
      setError('Support checkout is unavailable right now.')
    } finally {
      if (id === requestId.current) setLoading(false)
    }
  }

  const parsedAmount = parseSupportAmount(amount)

  return (
    <>
      <button
        className="shrink-0 rounded-full border border-white/30 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-habix-coral hover:text-habix-coral md:px-4 md:py-2 md:text-sm"
        onClick={() => setDialogOpen(true)}
        type="button"
      >
        Support
      </button>
      <dialog
        aria-labelledby="support-dialog-title"
        className="m-auto w-[min(24rem,calc(100%-2rem))] overflow-hidden rounded-xl border border-white/10 bg-[#15161a] p-0 text-white shadow-2xl backdrop:bg-black/70"
        onCancel={resetDialog}
        onClose={resetDialog}
        ref={dialogRef}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="text-base font-semibold" id="support-dialog-title">
            Support Habix Music Group
          </h2>
          <button
            aria-label="Close support dialog"
            className="rounded p-1 text-2xl leading-none text-white/60 hover:text-white"
            onClick={resetDialog}
            type="button"
          >
            ×
          </button>
        </div>
        <div className="space-y-4 p-5">
          {intent ? (
            <>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-white/60">Support</dt>
                  <dd>{formatUsdc(intent.breakdown.netAmount)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/60">Fee</dt>
                  <dd>{formatUsdc(intent.breakdown.transactionFee)}</dd>
                </div>
                <div className="flex justify-between gap-4 font-semibold">
                  <dt>Total</dt>
                  <dd>{formatUsdc(intent.breakdown.total)}</dd>
                </div>
              </dl>
              <SupportQr intentId={intent.intentId} key={intent.intentId} />
              <p className="text-center text-xs text-white/55">
                If the wallet declines this code, get a new one.
              </p>
              <div className="flex gap-2">
                <button
                  className="flex-1 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white/80 hover:border-white hover:text-white disabled:opacity-60"
                  disabled={loading}
                  onClick={() => setIntent(null)}
                  type="button"
                >
                  Change amount
                </button>
                <button
                  className="flex-1 rounded-full bg-habix-coral px-4 py-2 text-sm font-semibold text-black hover:bg-white disabled:opacity-60"
                  disabled={loading}
                  onClick={() => void createIntent()}
                  type="button"
                >
                  {loading ? 'Creating…' : 'Get a new code'}
                </button>
              </div>
            </>
          ) : (
            <form
              className="space-y-4"
              onSubmit={(event) => {
                event.preventDefault()
                void createIntent()
              }}
            >
              <div className="grid grid-cols-3 gap-2">
                {SUPPORT_PRESETS.map((preset) => (
                  <button
                    aria-pressed={amount === String(preset)}
                    className={`rounded-full border px-3 py-2 text-sm font-semibold ${
                      amount === String(preset)
                        ? 'border-habix-coral bg-habix-coral text-black'
                        : 'border-white/20 text-white hover:border-habix-coral'
                    }`}
                    key={preset}
                    onClick={() => setAmount(String(preset))}
                    type="button"
                  >
                    {preset} USDC
                  </button>
                ))}
              </div>
              <label className="block text-sm text-white/70">
                Custom amount
                <input
                  className="mt-1 w-full rounded-lg border border-white/15 bg-black px-3 py-2 text-white outline-none focus:border-habix-coral"
                  inputMode="decimal"
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="1.00"
                  value={amount}
                />
              </label>
              <p className="text-xs text-white/45">{supportAmountError()}</p>
              {error && (
                <p className="text-sm text-red-300" role="alert">
                  {error}
                </p>
              )}
              <button
                className="w-full rounded-full bg-habix-coral px-4 py-2 text-sm font-semibold text-black hover:bg-white disabled:opacity-60"
                disabled={parsedAmount === null || loading}
                type="submit"
              >
                {loading ? 'Creating…' : 'Continue'}
              </button>
            </form>
          )}
          {intent && error && (
            <p className="text-sm text-red-300" role="alert">
              {error}
            </p>
          )}
        </div>
      </dialog>
    </>
  )
}

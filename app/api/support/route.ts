import {createIvanaServer, IvanaError} from '@habix/ivana-checkout/server'

import {parseSupportAmount, supportAmountError} from '@/app/support/amounts'
import {ivanaApiKey} from '@/app/support/workerSettings'

const SUPPORTER = {
  name: 'Habix Music Group supporter',
  email: 'support@music.habixgroup.top',
}

export async function POST(request: Request) {
  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return Response.json({error: supportAmountError()}, {status: 400})
  }

  const amount = parseSupportAmount(
    payload && typeof payload === 'object' && 'amount' in payload ? payload.amount : undefined,
  )
  if (amount === null) {
    return Response.json({error: supportAmountError()}, {status: 400})
  }

  const apiKey = ivanaApiKey()
  if (!apiKey) {
    return Response.json({error: 'Support checkout is not configured.'}, {status: 503})
  }

  const idempotencyKey = crypto.randomUUID()
  try {
    const ivana = createIvanaServer({apiKey})
    const intent = await ivana.createPaymentIntent({
      customer: SUPPORTER,
      lineItems: [
        {
          title: 'Support Habix Music Group',
          type: 'donation',
          unitPriceUsdc: amount,
          quantity: 1,
        },
      ],
      merchantReference: `support-${idempotencyKey}`,
      idempotencyKey,
      paymentMethod: 'USDC',
    })
    return Response.json({
      intentId: intent.intentId,
      expiresAt: intent.expiresAt,
      breakdown: {
        netAmount: intent.breakdown.netAmount,
        vatAmount: intent.breakdown.vatAmount,
        transactionFee: intent.breakdown.transactionFee,
        total: intent.breakdown.total,
        currency: intent.breakdown.currency,
      },
    })
  } catch (error) {
    const status = error instanceof IvanaError && error.status && error.status >= 400 && error.status < 500 ? 400 : 502
    const message =
      error instanceof IvanaError && error.message
        ? error.message
        : 'Support checkout is unavailable right now.'
    return Response.json({error: message.slice(0, 300)}, {status})
  }
}

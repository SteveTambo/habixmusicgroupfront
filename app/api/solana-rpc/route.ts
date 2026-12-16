import {solanaRpcUrl} from '@/app/support/workerSettings'

const MAX_BODY_BYTES = 16_384

export async function POST(request: Request) {
  const body = await request.text()
  if (body.length > MAX_BODY_BYTES) {
    return Response.json({error: 'Request is too large.'}, {status: 413})
  }

  let upstream: Response
  try {
    upstream = await fetch(solanaRpcUrl(), {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body,
    })
  } catch {
    return Response.json({error: 'Solana RPC is unavailable.'}, {status: 502})
  }

  return new Response(upstream.body, {
    status: upstream.status,
    headers: {'content-type': upstream.headers.get('content-type') ?? 'application/json'},
  })
}

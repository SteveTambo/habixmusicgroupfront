import {getCloudflareContext} from '@opennextjs/cloudflare'

const PUBLIC_DEVNET_RPC = 'https://api.devnet.solana.com'

function workerSetting(name: 'IVANA_API_KEY' | 'SOLANA_RPC_URL'): string | undefined {
  try {
    const {env} = getCloudflareContext()
    const value = env[name]
    if (typeof value === 'string' && value.trim()) return value.trim()
  } catch {
    // `next dev` and `next start` have no Worker binding.
  }
  const fromProcess = process.env[name]
  return fromProcess?.trim() || undefined
}

export function ivanaApiKey() {
  return workerSetting('IVANA_API_KEY')
}

export function solanaRpcUrl() {
  return workerSetting('SOLANA_RPC_URL') ?? PUBLIC_DEVNET_RPC
}

'use client'

import {SolanaPayQR} from '@habix/ivana-checkout/react'
import {Connection} from '@solana/web3.js'
import {QRCodeSVG} from 'qrcode.react'
import {useMemo} from 'react'

function renderSupportQr(url: string) {
  return (
    <figure aria-label="Solana Pay QR code">
      <QRCodeSVG
        bgColor="#ffffff"
        fgColor="#0d0e12"
        marginSize={2}
        size={220}
        title="Solana Pay QR code"
        value={url}
      />
    </figure>
  )
}

export default function SupportQr({intentId}: {intentId: string}) {
  const connection = useMemo(() => {
    return new Connection(`${window.location.origin}/api/solana-rpc`, 'confirmed')
  }, [])

  return (
    <SolanaPayQR
      connection={connection}
      intentId={intentId}
      paymentMethod="USDC"
      renderQr={renderSupportQr}
    />
  )
}

import Image from 'next/image'
import Link from 'next/link'

import ReleaseArrow from './ReleaseArrow'
import SupportButton from './SupportButton'
import WalletConnect from './WalletConnect'

export default function WebsiteLayout({children}: LayoutProps<'/'>) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-black">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-habix-ink text-white">
        <nav
          aria-label="Main navigation"
          className="mx-auto grid w-full max-w-[100rem] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-1 md:gap-4 md:px-16 md:py-2 lg:px-32"
        >
          <Link aria-label="Habix Music Group home" className="shrink-0" href="/">
            <Image
              alt="Habix Music Group"
              className="h-auto w-[68px] md:w-[88px]"
              height={915}
              loading="eager"
              sizes="(max-width: 768px) 68px, 88px"
              src="/habix-logo-ink.png"
              width={1512}
            />
          </Link>
          <div className="hidden min-w-0 items-center justify-center gap-3 text-xs min-[960px]:flex lg:gap-4 lg:text-sm xl:gap-5 xl:text-base">
            <Link
              className="shrink-0 whitespace-nowrap text-white/75 transition hover:text-habix-coral"
              href="/#sound"
            >
              What we do
            </Link>
            <Link
              className="shrink-0 whitespace-nowrap text-white/75 transition hover:text-habix-coral"
              href="/#labels"
            >
              Labels
            </Link>
            <Link
              className="shrink-0 whitespace-nowrap text-white/75 transition hover:text-habix-coral"
              href="/#playlists"
            >
              Playlists
            </Link>
            <Link
              className="shrink-0 whitespace-nowrap text-white/75 transition hover:text-habix-coral"
              href="/#music-on-solana"
            >
              Music on Solana
            </Link>
            <Link
              className="shrink-0 whitespace-nowrap text-white/75 transition hover:text-habix-coral"
              href="/#stores"
            >
              Stores
            </Link>
            <Link
              className="shrink-0 whitespace-nowrap text-white/75 transition hover:text-habix-coral"
              href="/#about"
            >
              About
            </Link>
          </div>
          <div className="relative z-10 flex items-center justify-end gap-2">
            <SupportButton />
            <WalletConnect />
          </div>
        </nav>
      </header>

      <main className="w-full grow">{children}</main>

      <footer className="bg-habix-ink text-white">
        <div className="mx-auto flex w-full max-w-[100rem] flex-col gap-4 px-4 py-5 md:flex-row md:items-center md:justify-between md:px-16 md:py-10 lg:px-32">
          <Link aria-label="Habix Music Group home" className="w-fit" href="/">
            <Image
              alt="Habix Music Group"
              className="h-auto w-[92px]"
              height={915}
              sizes="92px"
              src="/habix-logo-ink.png"
              width={1512}
            />
          </Link>
          <Link className="text-sm font-medium transition hover:text-habix-coral" href="/#labels">
            Explore our labels <ReleaseArrow />
          </Link>
        </div>
        <div className="border-t border-white/15 px-4 py-4 text-center text-xs text-white/55">
          © 2024 Habix Music Group. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

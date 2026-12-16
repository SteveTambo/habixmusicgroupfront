import {expect, test} from '@playwright/test'

test('homepage content and wallet picker work on desktop and mobile', async ({page}) => {
  await page.route('https://www.wrhse.top/embed/**', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><html><body>WRHSE embed preview</body></html>',
    }),
  )
  await page.goto('/')

  await expect(page).toHaveTitle('Habix Music Group | Music on Solana & Audius in Nairobi')
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    /Discover BRYVVN albums and CA\$H CROPS by TO BE HIRO on Audius/,
  )
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    'Habix Music Group | Music on Solana & Audius in Nairobi',
  )
  await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute(
    'content',
    /Discover BRYVVN albums and CA\$H CROPS by TO BE HIRO on Audius/,
  )
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://music.habixgroup.top',
  )
  const organizationData = await page.locator('script[type="application/ld+json"]').textContent()
  const structuredData = JSON.parse(organizationData ?? '{}')
  expect(structuredData['@graph']).toEqual(
    expect.arrayContaining([
      expect.objectContaining({'@type': 'Organization'}),
      expect.objectContaining({
        '@type': 'ItemList',
        itemListElement: expect.arrayContaining([
          expect.objectContaining({
            item: expect.objectContaining({
              '@type': 'MusicPlaylist',
              name: '4EVER WAVY 🌊',
              url: 'https://open.spotify.com/playlist/6t5KdJynPmNtl5w3Cjge3U',
            }),
          }),
          expect.objectContaining({
            item: expect.objectContaining({
              '@type': 'MusicPlaylist',
              name: 'DEEP IN THE TROPICS',
              url: 'https://open.spotify.com/playlist/2j02x8aOV6aB4Z1TWwrAJ6',
            }),
          }),
        ]),
      }),
      expect.objectContaining({
        '@type': 'ItemList',
        name: 'Audius albums by BRYVVN and TO BE HIRO',
        itemListElement: expect.arrayContaining([
          expect.objectContaining({
            item: expect.objectContaining({
              '@type': 'MusicAlbum',
              name: 'S II',
              url: 'https://audius.co/thisisbryvvn/album/s-ii',
            }),
          }),
          expect.objectContaining({
            item: expect.objectContaining({
              '@type': 'MusicAlbum',
              name: 'Casino Hours',
              url: 'https://audius.co/thisisbryvvn/album/casino-hours',
            }),
          }),
          expect.objectContaining({
            item: expect.objectContaining({
              '@type': 'MusicAlbum',
              name: 'Playbook (EP)',
              url: 'https://audius.co/thisisbryvvn/album/playbook-ep',
            }),
          }),
          expect.objectContaining({
            item: expect.objectContaining({
              '@type': 'MusicAlbum',
              name: 'Roses Are Violet',
              url: 'https://audius.co/thisisbryvvn/album/roses-are-violet',
            }),
          }),
          expect.objectContaining({
            item: expect.objectContaining({
              '@type': 'MusicAlbum',
              name: 'Game Fears: Deep in the Tropics',
              url: 'https://audius.co/thisisbryvvn/album/game-fears-deep-in-the-tropics',
            }),
          }),
          expect.objectContaining({
            item: expect.objectContaining({
              '@type': 'MusicAlbum',
              name: 'CA$H CROPS',
              url: 'https://audius.co/bryvvnfanbase/album/cah-crops',
            }),
          }),
        ]),
      }),
    ]),
  )
  await expect(page.getByRole('heading', {name: 'Independent music, global ambition.'})).toBeVisible()
  await expect(page.getByRole('link', {name: 'Explore the group'}).locator('svg')).toBeVisible()
  await expect(page.getByRole('heading', {name: 'Multiple labels. One independent vision.'})).toBeVisible()
  await expect(page.getByRole('heading', {name: 'VIP Women’s Club'})).toBeVisible()
  await expect(page.getByRole('heading', {name: 'Playlists for the journey.'})).toBeVisible()
  await expect(page.getByRole('heading', {name: '4EVER WAVY 🌊'})).toBeVisible()
  await expect(page.getByRole('heading', {name: 'DEEP IN THE TROPICS', exact: true})).toBeVisible()
  await expect(page.getByRole('link', {name: 'Explore our labels'}).locator('svg')).toBeVisible()
  await expect(page.getByRole('heading', {name: 'Our stores.'})).toBeVisible()
  await expect(page.getByRole('link', {name: 'Stores', exact: true})).toHaveAttribute('href', '/#stores')
  await expect(page.locator('#stores output[aria-label^="Loading WRHSE"]')).toHaveCount(0)
  await expect(page.locator('iframe[title="WRHSE store"]')).toHaveAttribute(
    'src',
    'https://www.wrhse.top/embed/store/habix-test-2',
  )
  await expect(page.locator('iframe[title="WRHSE store"]')).toHaveAttribute('height', '720')
  await expect(page.locator('iframe[title="WRHSE product"]')).toHaveAttribute(
    'src',
    'https://www.wrhse.top/embed/product/632',
  )
  await expect(page.locator('iframe[title="WRHSE product"]')).toHaveAttribute('height', '560')
  await expect(page.getByRole('link', {name: 'Open product on WRHSE'})).toHaveCount(0)
  const storefrontHeight = await page
    .locator('#stores article')
    .nth(0)
    .evaluate((article) => article.getBoundingClientRect().height)
  const productCardHeight = await page
    .locator('#stores article')
    .nth(1)
    .evaluate((article) => article.getBoundingClientRect().height)
  expect(productCardHeight).toBeLessThan(storefrontHeight)
  await expect(page.getByRole('img', {name: '1912 CA cover artwork'})).toBeVisible()
  await expect(page.getByRole('link', {name: 'Listen to 19.12 on Spotify'})).toHaveAttribute(
    'href',
    'https://open.spotify.com/album/1HIBBq4SInYgY2iadN7vTX',
  )
  const gagaLink = page.getByRole('link', {name: 'Listen to GAGA on Spotify'})
  await expect(gagaLink).toHaveAttribute(
    'href',
    'https://open.spotify.com/album/0qhxJzZYffPHSSzgOYth6C',
  )
  await expect(
    gagaLink.getByRole('img', {
      name: 'Black-and-white portrait of a musician wearing a VIP Women’s Club shirt',
    }),
  ).toBeVisible()
  await expect(page.getByRole('link', {name: 'Listen to Matriarch on Spotify'})).toHaveAttribute(
    'href',
    'https://open.spotify.com/album/3zYQw9LGAltIr14AL8z8cm',
  )
  await expect(page.locator('iframe[title^="Spotify playlist:"]')).toHaveCount(2)
  await expect(page.getByRole('link', {name: 'Listen to 4EVER WAVY 🌊 on Spotify'})).toHaveAttribute(
    'href',
    'https://open.spotify.com/playlist/6t5KdJynPmNtl5w3Cjge3U',
  )
  await expect(page.getByRole('link', {name: 'Listen to DEEP IN THE TROPICS on Spotify'})).toHaveAttribute(
    'href',
    'https://open.spotify.com/playlist/2j02x8aOV6aB4Z1TWwrAJ6',
  )
  await expect(page.getByRole('heading', {name: 'Music on Solana.'})).toBeVisible()
  await expect(page.getByRole('link', {name: 'Music on Solana', exact: true})).toHaveAttribute(
    'href',
    '/#music-on-solana',
  )
  await expect(page.locator('#music-on-solana iframe[title^="Audius album:"]')).toHaveCount(6)
  const solanaAlbumLinks = [
    [
      'S II',
      'https://audius.co/thisisbryvvn/album/s-ii',
      'https://audius.co/embed/album/thisisbryvvn/s-ii',
    ],
    [
      'Casino Hours',
      'https://audius.co/thisisbryvvn/album/casino-hours',
      'https://audius.co/embed/album/thisisbryvvn/casino-hours',
    ],
    [
      'Playbook (EP)',
      'https://audius.co/thisisbryvvn/album/playbook-ep',
      'https://audius.co/embed/album/thisisbryvvn/playbook-ep',
    ],
    [
      'Roses Are Violet',
      'https://audius.co/thisisbryvvn/album/roses-are-violet',
      'https://audius.co/embed/album/thisisbryvvn/roses-are-violet',
    ],
    [
      'Game Fears: Deep in the Tropics',
      'https://audius.co/thisisbryvvn/album/game-fears-deep-in-the-tropics',
      'https://audius.co/embed/album/thisisbryvvn/game-fears-deep-in-the-tropics',
    ],
    [
      'CA$H CROPS',
      'https://audius.co/bryvvnfanbase/album/cah-crops',
      'https://audius.co/embed/album/bryvvnfanbase/cah-crops',
    ],
  ] as const
  for (const [title, href, embedSrc] of solanaAlbumLinks) {
    await expect(page.getByRole('link', {name: `Listen to ${title} on Audius`})).toHaveAttribute(
      'href',
      href,
    )
    await expect(page.locator(`iframe[title="Audius album: ${title}"]`)).toHaveAttribute(
      'src',
      embedSrc,
    )
  }
  await expect(page.getByText('By TO BE HIRO on Audius', {exact: true})).toBeVisible()
  await expect(
    page.getByText('featured by Habix Music Group', {exact: false}).first(),
  ).toBeVisible()

  const robots = await page.request.get('/robots.txt')
  expect(robots.ok()).toBe(true)
  expect(await robots.text()).toContain('Sitemap: https://music.habixgroup.top/sitemap.xml')

  const sitemap = await page.request.get('/sitemap.xml')
  expect(sitemap.ok()).toBe(true)
  expect(await sitemap.text()).toContain('<loc>https://music.habixgroup.top</loc>')

  await page.getByRole('button', {name: 'Connect wallet'}).click()
  const walletDialog = page.getByRole('dialog', {name: 'Connect a wallet'})
  await expect(walletDialog).toBeVisible()
  await expect(walletDialog.getByText('Phantom')).toBeVisible()
  await expect(walletDialog.getByText('Solflare')).toBeVisible()
  await expect(walletDialog.locator('img')).toHaveCount(2)
  await expect(walletDialog.locator('img').nth(0)).toHaveJSProperty('complete', true)
  await page.getByRole('button', {name: 'Close wallet dialog'}).click()
  await expect(walletDialog).not.toBeVisible()

  const rejectedAmount = await page.request.post('/api/support', {data: {amount: 0}})
  expect(rejectedAmount.status()).toBe(400)
  expect(await rejectedAmount.json()).toEqual({
    error: 'Enter an amount from 1 to 500 USDC, with at most two decimal places.',
  })

  await page.route('**/api/support', async (route) => {
    await route.fulfill({
      contentType: 'application/json',
      body: JSON.stringify({
        intentId: 'intent-test-1',
        expiresAt: '2099-01-01T00:00:00.000Z',
        breakdown: {
          netAmount: 10,
          vatAmount: 0,
          transactionFee: 0.16,
          total: 10.16,
          currency: 'USDC',
        },
      }),
    })
  })

  await page.getByRole('button', {name: 'Support'}).click()
  const supportDialog = page.getByRole('dialog', {name: 'Support Habix Music Group'})
  await expect(supportDialog).toBeVisible()
  await supportDialog.getByRole('button', {name: '10 USDC'}).click()
  await supportDialog.getByRole('button', {name: 'Continue'}).click()
  await expect(supportDialog.getByText('10.00 USDC', {exact: true})).toBeVisible()
  await expect(supportDialog.getByText('0.16 USDC', {exact: true})).toBeVisible()
  await expect(supportDialog.getByText('10.16 USDC', {exact: true})).toBeVisible()
  await expect(supportDialog.getByRole('link', {name: 'Pay with a Solana wallet'})).toHaveAttribute(
    'href',
    /^solana:/,
  )
  await expect(supportDialog.getByRole('figure', {name: 'Solana Pay QR code'})).toBeVisible()
  await supportDialog.getByRole('button', {name: 'Close support dialog'}).click()
  await expect(supportDialog).not.toBeVisible()

  await page.setViewportSize({width: 390, height: 844})
  await expect(page.getByRole('button', {name: 'Connect wallet'})).toBeVisible()
  await page.getByRole('button', {name: 'Support'}).click()
  await expect(page.getByRole('dialog', {name: 'Support Habix Music Group'})).toBeVisible()
  await page.getByRole('button', {name: 'Close support dialog'}).click()
  await expect(page.getByRole('heading', {name: 'Independent music, global ambition.'})).toBeVisible()
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth),
  ).toBe(true)
})

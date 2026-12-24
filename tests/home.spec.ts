import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const pages = [
  {
    path: '/',
    lang: 'es',
    title: 'La próxima comunidad todavía no tiene nombre.',
    other: 'English',
    otherPath: '/en/'
  },
  { path: '/en/', lang: 'en', title: 'The next community doesn’t have a name yet.', other: 'Español', otherPath: '/' }
]

for (const { lang, other, otherPath, path, title } of pages) {
  test.describe(`home in ${lang}`, () => {
    test('announces the next community and where the news will be', async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', error => errors.push(error.message))
      await page.goto(path)

      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
      const hero = page.locator('.hero')
      const meetup = hero.getByRole('link', { name: /Meetup/u })
      await expect(meetup).toHaveAttribute('href', 'https://www.meetup.com/react-js-medellin/')
      await expect(meetup).toHaveAttribute('target', '_blank')
      await expect(meetup).toHaveAttribute('rel', /noopener/u)
      await expect(hero.getByRole('link', { name: /Instagram/u })).toHaveAttribute(
        'href',
        'https://www.instagram.com/reactjscolombia/'
      )
      expect(errors).toEqual([])
    })

    test('finishes its opening within five seconds', async ({ page }) => {
      await page.goto(path)
      await expect(page.locator('.hero')).toHaveAttribute('data-hero-state', 'settled', { timeout: 5000 })
    })

    test('has no accessibility violations', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto(path)
      const { violations } = await new AxeBuilder({ page }).analyze()
      expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([])
    })

    for (const width of [320, 390, 768, 960, 1200, 1440]) {
      test(`fits a ${width}px screen without sideways scrolling`, async ({ page }) => {
        await page.setViewportSize({ width, height: 844 })
        await page.goto(path)
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        expect(overflow).toBeLessThanOrEqual(0)
      })
    }

    test('keeps the header on one line at every width', async ({ page }) => {
      await page.goto(path)
      const headerHeight = async (width: number) => {
        await page.setViewportSize({ width, height: 844 })
        return page.locator('.ui-site-header').evaluate(header => header.getBoundingClientRect().height)
      }
      // The spacing follows a new width one frame later, so wait for it.
      await expect.poll(() => headerHeight(320)).toBe(72)
      await expect.poll(() => headerHeight(640)).toBe(72)
      await expect.poll(() => headerHeight(736)).toBe(72)
      await expect.poll(() => headerHeight(740)).toBe(72)
      await expect.poll(() => headerHeight(799)).toBe(72)
      await expect.poll(() => headerHeight(800)).toBe(72)
    })

    test('switches language', async ({ isMobile, page }) => {
      await page.goto(path)
      if (isMobile) await page.getByRole('button', { name: /^Men[uú]$/u }).click()
      await page.getByRole('link', { name: other }).filter({ visible: true }).click()
      await expect(page).toHaveURL(url => url.pathname === otherPath)
    })
  })
}

test('finishes its opening within five seconds on a slow device', async ({ page }) => {
  await page.addInitScript(() => {
    window.requestAnimationFrame = callback => window.setTimeout(() => callback(performance.now()), 400)
  })
  await page.goto('/')
  await expect(page.locator('.hero')).toHaveAttribute('data-hero-state', 'settled', { timeout: 5000 })
})

test('shows the finished year at once to visitors who ask for less motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('[data-hero-year]').filter({ visible: true })).toHaveCount(1)
  await expect(page.locator('[data-hero-atom]')).toBeHidden()
  await expect(page.locator('.hero')).not.toHaveAttribute('data-hero-state')
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('still shows the year and the featured talks', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('[data-hero-year]').filter({ visible: true })).toHaveCount(1)
    await expect(page.locator('.meetup')).toHaveCount(26)
  })
})

test('a topic leads to the meetup where it came up', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /RxJS/u }).first().click()
  await expect(page.locator('.meetup:target')).toContainText('RxJS')
  await expect(page.locator('.meetup:target')).toBeInViewport()
})

for (const { name, url } of [
  { name: 'Andres Duque', url: 'https://www.aduquehd.com/' },
  { name: 'Santiago Molina', url: 'https://santi020k.com/' }
]) {
  test(`thanks ${name} with a photo and a link to their website`, async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.lead')).toHaveCount(2)
    const lead = page.locator('.lead').filter({ hasText: name })
    await expect(lead.getByRole('link')).toHaveAttribute('href', url)
    await expect(lead.getByRole('link')).toHaveAttribute('target', '_blank')
    const photo = lead.getByRole('img', { name: new RegExp(`^${name}`, 'u') })
    await photo.scrollIntoViewIfNeeded()
    await expect(photo).toHaveJSProperty('complete', true)
    expect(await photo.evaluate(image => image instanceof HTMLImageElement && image.naturalWidth)).toBeGreaterThan(0)
  })
}

test('the first years unfold on request', async ({ page }) => {
  await page.goto('/')
  const first = page.locator('.older .meetup').last()
  await expect(first).toBeHidden()
  await page.getByText('Charlas de 2017 a 2019').click()
  await expect(first).toBeVisible()
})

test('a topic opens the folded years again after they are closed', async ({ page }) => {
  await page.goto('/')
  const topic = page.getByRole('link', { name: /RxJS/u }).first()
  await topic.click()
  await expect(page.locator('.meetup:target')).toBeInViewport()
  await page.getByText('Charlas de 2017 a 2019').click()
  await expect(page.locator('.meetup:target')).toBeHidden()
  await topic.click()
  await expect(page.locator('.meetup:target')).toBeInViewport()
})

test('the featured talks draw one dot per sign-up', async ({ page }) => {
  await page.goto('/')
  const flags = await page.locator('.crowd-flag').evaluateAll(elements =>
    elements.map(element => ({
      dots: element.innerHTML.split('h0').length - 1,
      people: Number(element.getAttribute('data-people'))
    }))
  )
  expect(flags).toHaveLength(26)
  for (const { dots, people } of flags) expect(dots).toBe(people)
})

test('unknown pages point back home in both languages', async ({ page }) => {
  const response = await page.goto('/no-existe/')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Esta página no existe')
  await expect(page.locator('main').getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/en/')
})

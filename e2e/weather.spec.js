import { test, expect } from '@playwright/test'

async function mockMaps(page) {
  await page.route('https://maps.googleapis.com/**', route => route.fulfill({
    contentType: 'application/javascript',
    body: `
      window.google = { maps: { places: { Autocomplete: class {
        constructor(input) { this.input = input; window.mockAutocomplete = this }
        addListener(event, callback) { this.callback = callback }
        getPlace() { return this.place }
        select(city) {
          this.place = { formatted_address: city, address_components: [{ long_name: city }] }
          this.callback()
        }
      } } } }
    `
  }))
}

async function selectCity(page, city) {
  await page.waitForFunction(() => Boolean(window.mockAutocomplete))
  const input = page.getByRole('textbox', { name: 'Search for a city' })
  await input.fill(city)
  await page.evaluate(name => {
    if (window.mockAutocomplete.input !== document.getElementById('autocomplete')) {
      throw new Error('Autocomplete lost its input')
    }
    window.mockAutocomplete.select(name)
  }, city)
}

test('shows weather for a selected city and recalls recent cities', async ({ page }) => {
  await mockMaps(page)
  await page.route('https://api.openweathermap.org/**', route => {
    const city = new URL(route.request().url()).searchParams.get('q')
    return route.fulfill({ json: { cod: 200, main: { temp: city === 'London' ? 61 : 72 } } })
  })
  await page.goto('/')
  await selectCity(page, 'London')
  await expect(page.getByText(/The current weather in London is 61/)).toBeVisible()
  await selectCity(page, 'Paris')
  await expect(page.getByText(/The current weather in Paris is 72/)).toBeVisible()
  await page.getByRole('button', { name: 'Choose a Recent City' }).click()
  await page.getByRole('button', { name: 'London' }).click()
  await expect(page.getByText(/The current weather in London is 61/)).toBeVisible()
  const search = page.getByRole('textbox', { name: 'Search for a city' })
  await expect(search).toHaveValue('London')
  await search.fill('Par')
  await page.getByRole('button', { name: 'Choose a Recent City' }).click()
  await page.getByRole('button', { name: 'London' }).click()
  await expect(search).toHaveValue('London')
})

test('reports a city not found by the weather service', async ({ page }) => {
  await mockMaps(page)
  await page.route('https://api.openweathermap.org/**', route => route.fulfill({
    status: 404,
    json: { cod: '404', message: 'city not found' }
  }))
  await page.goto('/')
  await selectCity(page, 'Unknown City')
  await expect(page.getByText('Error: city not found')).toBeVisible()
})

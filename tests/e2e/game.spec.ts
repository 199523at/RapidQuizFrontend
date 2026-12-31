import { expect, test } from '@playwright/test'

test('tam oyun: süre dolması, isim kaydetme, skor tablosunda görünme', async ({ page }, info) => {
  const name = `E2E ${info.project.name}`
  await page.goto('/')
  await page.getByRole('link', { name: /Fizik/ }).click()
  await expect(page).toHaveURL(/question/, { timeout: 10_000 })

  const progress = (n: number) => page.getByText(`${n} / 20`, { exact: true })
  for (let n = 1; n <= 20; n++) {
    await expect(progress(n)).toBeVisible()
    if (n === 2) {
      // Hic cevaplamadan bekle: sure dolar ve otomatik gecilir.
      await expect(page.getByRole('status')).toHaveText('Süre doldu', { timeout: 14_000 })
    } else {
      await expect(page.locator('button[data-state]').first()).toBeEnabled()
      await page.keyboard.press('1')
    }
  }

  await expect(page).toHaveURL(/result/)
  await page.getByLabel('Skor tablosu için adın').fill(name)
  await page.getByRole('button', { name: 'Kaydet' }).click()
  await expect(page.getByRole('status')).toContainText('Kaydedildi')

  await page.getByRole('link', { name: 'Skor tablosunu gör' }).click()
  await expect(page.locator('[data-own]').or(page.getByText('Senin sıran'))).toBeVisible()
})

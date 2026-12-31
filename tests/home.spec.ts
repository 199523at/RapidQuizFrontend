import { flushPromises, mount, RouterLinkStub } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { expect, it, vi } from 'vitest'

import HomeView from '../src/views/HomeView.vue'

vi.mock('../src/api/endpoints', () => ({
  getLeaderboard: async () => [],
  getCategories: async () => [{ slug: 'fizik', name: 'Fizik', description: 'd', icon: 'atom' }],
}))

it('ana sayfada slogan ve kategoriler görünür', async () => {
  const wrapper = mount(HomeView, {
    global: { plugins: [createPinia()], stubs: { RouterLink: RouterLinkStub } },
  })
  await flushPromises()
  expect(wrapper.text()).toContain('20 soru. 10 saniye. Tek şans.')
  expect(wrapper.text()).toContain('Fizik')
})

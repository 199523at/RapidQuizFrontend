import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import HomeView from '../src/views/HomeView.vue'

it('ana sayfada slogan görünür', () => {
  expect(mount(HomeView).text()).toContain('20 soru. 5 saniye. Tek şans.')
})

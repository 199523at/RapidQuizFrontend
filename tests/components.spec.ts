import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import AnswerButton from '../src/components/AnswerButton.vue'
import TimerRing from '../src/components/TimerRing.vue'

it.each([
  [10000, 0, '10', 'text-accent'],
  [5000, 0.5, '5', 'text-accent'],
  [1500, 0.85, '2', 'text-danger'],
  [0, 1, '0', 'text-danger'],
])('süre halkası: %i ms', (remaining, emptied, seconds, color) => {
  const ring = mount(TimerRing, { props: { remaining, limit: 10000 } })
  const circle = ring.get('[data-test=timer-fill]')
  const length = Number(circle.attributes('stroke-dasharray'))
  expect(Number(circle.attributes('stroke-dashoffset')) / length).toBeCloseTo(emptied)
  expect(ring.text()).toBe(seconds)
  expect(ring.classes()).toContain(color)
})

it('cevap butonu tıklanınca seçim yayar, kapalıyken yaymaz', async () => {
  const props = { index: 0, text: 'Şık', state: 'idle' as const, disabled: false }
  const wrapper = mount(AnswerButton, { props })
  await wrapper.trigger('click')
  await wrapper.setProps({ disabled: true })
  await wrapper.trigger('click')
  expect(wrapper.emitted('choose')).toHaveLength(1)
})

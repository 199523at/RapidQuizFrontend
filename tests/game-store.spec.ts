import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, expect, it, vi } from 'vitest'

import * as api from '../src/api/endpoints'
import { FEEDBACK_MS, useGameStore } from '../src/stores/game'

vi.mock('../src/api/endpoints')

const question = (id: number) => ({
  position: id,
  total: 20,
  time_limit_ms: 5000,
  remaining_ms: 5000,
  question: { id, text: `Soru ${id}` },
  choices: [{ id: 1, text: 'a' }],
})
const reply = (finished: boolean) => ({
  is_correct: true,
  timed_out: false,
  time_ms: 100,
  points: 149,
  score: 149,
  correct_count: 1,
  finished,
})
const apiError = (code: string) => ({
  isAxiosError: true,
  response: { data: { error: { code } } },
})

async function started() {
  vi.mocked(api.startGame).mockResolvedValue({
    game_id: 'g',
    game_token: 't',
    total_questions: 20,
    time_limit_ms: 5000,
  })
  vi.mocked(api.nextQuestion).mockResolvedValueOnce(question(1))
  const game = useGameStore()
  await game.start('fizik')
  await game.loadNext()
  return game
}

beforeEach(() => {
  vi.resetAllMocks()
  vi.useFakeTimers()
  sessionStorage.clear()
  setActivePinia(createPinia())
})

it('cevap → geri bildirim → sonraki soru', async () => {
  const game = await started()
  vi.mocked(api.sendAnswer).mockResolvedValue(reply(false))
  vi.mocked(api.nextQuestion).mockResolvedValueOnce(question(2))
  const done = game.answer(1)
  await vi.advanceTimersByTimeAsync(0)
  expect(game.phase).toBe('feedback')
  await vi.advanceTimersByTimeAsync(FEEDBACK_MS)
  await done
  expect([game.phase, game.question?.position, game.selected]).toEqual(['question', 2, null])
})

it('aynı soru için ikinci cevap gönderilmez', async () => {
  const game = await started()
  vi.mocked(api.sendAnswer).mockReturnValue(new Promise(() => {}))
  game.answer(1)
  game.answer(null)
  expect(api.sendAnswer).toHaveBeenCalledTimes(1)
})

it('son cevaptan sonra sonuç alınır', async () => {
  const game = await started()
  vi.mocked(api.sendAnswer).mockResolvedValue(reply(true))
  vi.mocked(api.getResult).mockResolvedValue({ score: 149 } as never)
  const done = game.answer(1)
  await vi.advanceTimersByTimeAsync(FEEDBACK_MS)
  await done
  expect(game.phase).toBe('finished')
})

it('cevap yanıtı kaybolursa sunucudaki durumdan devam edilir', async () => {
  const game = await started()
  vi.mocked(api.sendAnswer).mockRejectedValue(apiError('already_answered'))
  vi.mocked(api.nextQuestion).mockResolvedValueOnce(question(2))
  await game.answer(1)
  expect(game.question?.position).toBe(2)
})

it('süresi dolan oyun hata durumuna geçer', async () => {
  const game = await started()
  vi.mocked(api.sendAnswer).mockRejectedValue(apiError('game_expired'))
  await game.answer(1)
  expect([game.phase, game.error]).toEqual(['error', 'game_expired'])
})

it('oyundan çıkınca geç gelen yanıt yok sayılır', async () => {
  const game = await started()
  vi.mocked(api.sendAnswer).mockResolvedValue(reply(false))
  const done = game.answer(1)
  game.reset()
  await vi.advanceTimersByTimeAsync(FEEDBACK_MS)
  await done
  expect([game.phase, game.question]).toEqual(['idle', null])
  expect(sessionStorage.length).toBe(0)
})

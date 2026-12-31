/**
 * Oyun durumu. Puan, sure ve soru sirasi sunucudan gelir; burada hesaplanmaz.
 */
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import { errorCode } from '../api/client'
import * as api from '../api/endpoints'
import type { AnswerResult, GameResult, QuestionPayload, ScoreSaved } from '../api/types'

export const FEEDBACK_MS = 600
const STORAGE_KEY = 'rapid-quiz-game'

interface Session {
  gameId: string
  token: string
  category: string
  saved: ScoreSaved | null
}

export type Phase = 'idle' | 'loading' | 'question' | 'answering' | 'feedback' | 'finished' | 'error'

function restore(): Session | null {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null')
  } catch {
    return null
  }
}

export const useGameStore = defineStore('game', () => {
  const session = ref<Session | null>(restore())
  const phase = ref<Phase>('idle')
  const question = ref<QuestionPayload | null>(null)
  const deadline = ref(0)
  const selected = ref<number | null>(null)
  const feedback = ref<AnswerResult | null>(null)
  const result = ref<GameResult | null>(null)
  // Yalnizca gosterim: sunucunun bildirdigi puan, soru sonuclari ve ust uste dogru sayisi.
  const score = ref(0)
  const streak = ref(0)
  const outcomes = ref<Record<number, boolean>>({})
  const error = ref('')
  // Oyun sifirlaninca eski isteklerin yaniti yok sayilir.
  let generation = 0

  const inProgress = computed(() =>
    ['loading', 'question', 'answering', 'feedback'].includes(phase.value),
  )

  function persist() {
    if (session.value) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session.value))
    else sessionStorage.removeItem(STORAGE_KEY)
  }

  function clearRound() {
    question.value = null
    selected.value = null
    feedback.value = null
  }

  function reset() {
    generation++
    session.value = null
    result.value = null
    score.value = 0
    streak.value = 0
    outcomes.value = {}
    error.value = ''
    phase.value = 'idle'
    clearRound()
    persist()
  }

  function fail(cause: unknown) {
    error.value = errorCode(cause)
    phase.value = 'error'
  }

  async function start(category: string) {
    reset()
    const current = generation
    try {
      const game = await api.startGame(category)
      if (current !== generation) return
      session.value = { gameId: game.game_id, token: game.game_token, category, saved: null }
      persist()
    } catch (cause) {
      if (current === generation) fail(cause)
    }
  }

  async function loadNext() {
    const game = session.value
    if (!game) return
    const current = generation
    phase.value = 'loading'
    error.value = ''
    try {
      const payload = await api.nextQuestion(game.gameId, game.token)
      if (current !== generation) return
      clearRound()
      question.value = payload
      deadline.value = performance.now() + payload.remaining_ms
      phase.value = 'question'
    } catch (cause) {
      if (current !== generation) return
      if (errorCode(cause) === 'game_finished') await loadResult()
      else fail(cause)
    }
  }

  /** choiceId null: sure doldu. Ayni soru icin yalnizca ilk cagri gecerli. */
  async function answer(choiceId: number | null) {
    const game = session.value
    if (!game || !question.value || phase.value !== 'question') return
    const current = generation
    phase.value = 'answering'
    selected.value = choiceId
    try {
      const reply = await api.sendAnswer(game.gameId, game.token, question.value.question.id, choiceId)
      if (current !== generation) return
      feedback.value = reply
      score.value = reply.score
      streak.value = reply.is_correct ? streak.value + 1 : 0
      outcomes.value[question.value.position] = reply.is_correct
      phase.value = 'feedback'
      await new Promise((resolve) => setTimeout(resolve, FEEDBACK_MS))
      if (current !== generation) return
      await (reply.finished ? loadResult() : loadNext())
    } catch (cause) {
      if (current !== generation) return
      // Cevap ulasmis ya da sure sunucuda dolmus olabilir: dogruyu "next" soyler.
      if (['network', 'already_answered'].includes(errorCode(cause))) await loadNext()
      else fail(cause)
    }
  }

  async function loadResult() {
    const game = session.value
    if (!game) return
    const current = generation
    error.value = ''
    try {
      const reply = await api.getResult(game.gameId, game.token)
      if (current !== generation) return
      result.value = reply
      clearRound()
      phase.value = 'finished'
    } catch (cause) {
      if (current === generation) fail(cause)
    }
  }

  /** Hata kodunu doner; basarida bos dize. */
  async function save(name: string): Promise<string> {
    const game = session.value
    if (!game) return 'game_not_found'
    try {
      game.saved = await api.saveScore(game.gameId, game.token, name)
      persist()
      return ''
    } catch (cause) {
      return errorCode(cause)
    }
  }

  return {
    session,
    phase,
    question,
    deadline,
    selected,
    feedback,
    result,
    score,
    streak,
    outcomes,
    error,
    inProgress,
    reset,
    start,
    loadNext,
    answer,
    loadResult,
    save,
  }
})

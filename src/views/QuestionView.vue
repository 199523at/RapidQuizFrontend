<script setup lang="ts">
import { computed, onMounted, onUnmounted, toRef, watch } from 'vue'
import { onBeforeRouteLeave, useRouter } from 'vue-router'

import AnswerButton, { type AnswerState } from '../components/AnswerButton.vue'
import ProgressBar from '../components/ProgressBar.vue'
import TimerRing from '../components/TimerRing.vue'
import { useCountdown } from '../composables/useCountdown'
import { useKeyboardAnswers } from '../composables/useKeyboardAnswers'
import { useTween } from '../composables/useTween'
import { errorText, fill, t } from '../i18n'
import { useCategoriesStore } from '../stores/categories'
import { useGameStore } from '../stores/game'
import { themeBySlug } from '../theme'

const router = useRouter()
const game = useGameStore()
const categories = useCategoriesStore()
const score = useTween(() => game.score)

const { remaining } = useCountdown(
  toRef(game, 'deadline'),
  computed(() => game.phase === 'question'),
  () => game.answer(null),
)

function choose(index: number) {
  const choice = game.question?.choices[index]
  if (choice) game.answer(choice.id)
}
useKeyboardAnswers(choose)

function stateOf(id: number): AnswerState {
  const reply = game.feedback
  if (game.selected !== id) return game.phase === 'question' ? 'idle' : 'dimmed'
  if (!reply || reply.timed_out) return 'selected'
  return reply.is_correct ? 'correct' : 'wrong'
}

const message = computed(() => {
  const reply = game.feedback
  if (!reply) return ''
  if (reply.timed_out) return t.question.timeout
  const template = reply.is_correct ? t.question.correct : t.question.wrong
  return fill(template, { points: reply.points })
})

watch(
  () => game.phase,
  (phase) => {
    if (phase === 'finished') router.replace({ name: 'result' })
  },
)

const warn = (event: BeforeUnloadEvent) => {
  if (game.inProgress) event.preventDefault()
}

onMounted(() => {
  categories.load()
  window.addEventListener('beforeunload', warn)
  if (!game.session) router.replace({ name: 'home' })
  else game.loadNext()
})
onUnmounted(() => window.removeEventListener('beforeunload', warn))

onBeforeRouteLeave((to) => {
  if (to.name === 'result' || !game.inProgress) return true
  if (!window.confirm(t.question.leave)) return false
  game.reset()
  return true
})
</script>

<template>
  <main class="page">
    <div v-if="game.phase === 'error'" class="text-center" role="alert">
      <p class="mb-4">{{ errorText(game.error) }}</p>
      <div class="flex justify-center gap-3">
        <button v-if="game.error === 'network'" class="btn" type="button" @click="game.loadNext">
          {{ t.home.retry }}
        </button>
        <RouterLink class="btn" :to="{ name: 'home' }">{{ t.leaderboard.home }}</RouterLink>
      </div>
    </div>

    <template v-else-if="game.question">
      <ProgressBar
        :position="game.question.position"
        :total="game.question.total"
        :outcomes="game.outcomes"
      />

      <div class="mt-5 flex items-center justify-between gap-3">
        <span class="chip" v-if="game.session">
          <span
            class="h-2.5 w-2.5 rounded-full"
            :style="{ background: themeBySlug(game.session.category).from }"
          />
          {{ categories.nameOf(game.session.category) }}
        </span>
        <span class="flex items-center gap-2">
          <span v-if="game.streak >= 2" class="chip pop" :key="game.streak">
            🔥 {{ fill(t.question.streak, { count: game.streak }) }}
          </span>
          <span class="chip font-display tabular-nums">⭐ {{ score }}</span>
        </span>
      </div>

      <Transition name="slide" appear>
        <section :key="game.question.question.id">
          <div class="card relative mt-12 mb-6 !pt-14 !pb-8 text-center">
            <TimerRing
              class="absolute -top-10 left-1/2 -translate-x-1/2 rounded-full bg-bg"
              :remaining="remaining"
              :limit="game.question.time_limit_ms"
            />
            <h1 class="m-0 font-display text-[22px] leading-snug font-bold sm:text-[30px]">
              {{ game.question.question.text }}
            </h1>
          </div>
          <div class="grid gap-3 sm:grid-cols-2">
            <AnswerButton
              v-for="(choice, index) in game.question.choices"
              :key="choice.id"
              :index="index"
              :text="choice.text"
              :state="stateOf(choice.id)"
              :disabled="game.phase !== 'question'"
              @choose="choose(index)"
            />
          </div>
        </section>
      </Transition>

      <div
        v-if="game.feedback"
        :key="game.question.position"
        class="flash"
        :style="{ '--flash': game.feedback.is_correct ? '#34d399' : '#f87171' }"
        aria-hidden="true"
      />

      <p class="mt-6 min-h-12 text-center font-display text-2xl font-bold" role="status">
        <span
          v-if="message"
          class="pop inline-block"
          :class="game.feedback?.is_correct ? 'text-success' : 'text-danger'"
          >{{ message }}</span
        >
      </p>
    </template>

    <p v-else class="text-center text-muted">{{ t.question.loading }}</p>
  </main>
</template>

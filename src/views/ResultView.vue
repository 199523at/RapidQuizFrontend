<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

import ConfettiBurst from '../components/ConfettiBurst.vue'
import { useTween } from '../composables/useTween'
import { errorText, fill, t } from '../i18n'
import { useGameStore } from '../stores/game'

const router = useRouter()
const game = useGameStore()
const name = ref('')
const saveError = ref('')
const saving = ref(false)

const verdict = computed(() => {
  const correct = game.result?.correct_count ?? 0
  const [emoji, title] =
    correct >= 16
      ? ['🏆', t.result.great]
      : correct >= 10
        ? ['🎉', t.result.good]
        : ['💪', t.result.keep]
  return { emoji, title }
})

const average = computed(() => {
  const ms = game.result?.average_time_ms
  return ms == null ? '–' : fill(t.result.seconds, { value: (ms / 1000).toFixed(1) })
})

const shown = useTween(() => game.result?.score, 1400)

onMounted(() => {
  if (!game.session) router.replace({ name: 'home' })
  else if (!game.result) game.loadResult()
})

async function submit() {
  if (saving.value) return
  saving.value = true
  const code = await game.save(name.value)
  saveError.value = code ? errorText(code) : ''
  saving.value = false
}

function playAgain() {
  const slug = game.session?.category
  if (slug) router.push({ name: 'countdown', params: { slug } })
}
</script>

<template>
  <main class="page text-center">
    <div v-if="game.phase === 'error'" role="alert">
      <p class="mb-4">{{ errorText(game.error) }}</p>
      <RouterLink class="btn" :to="{ name: 'home' }">{{ t.leaderboard.home }}</RouterLink>
    </div>

    <template v-else-if="game.result && game.session">
      <ConfettiBurst v-if="game.result.correct_count >= 10" />
      <div class="hero rise rounded-3xl p-8">
        <p class="pop m-0 text-6xl" aria-hidden="true">{{ verdict.emoji }}</p>
        <h1 class="mt-2 mb-0 font-display text-2xl font-bold">{{ verdict.title }}</h1>
        <p class="mt-4 mb-0 font-display text-8xl font-bold tabular-nums" data-test="score">
          {{ shown }}
        </p>
        <p class="m-0 text-white/90">{{ t.result.score }}</p>
      </div>

      <dl class="mt-4 grid grid-cols-2 gap-4">
        <div class="card rise" style="--i: 3">
          <dt class="text-sm text-muted">✅ {{ t.result.correct }}</dt>
          <dd class="m-0 font-display text-3xl font-bold text-success">
            {{ game.result.correct_count }}/{{ game.result.total_questions }}
          </dd>
        </div>
        <div class="card rise" style="--i: 5">
          <dt class="text-sm text-muted">⚡ {{ t.result.average }}</dt>
          <dd class="m-0 font-display text-3xl font-bold">{{ average }}</dd>
        </div>
      </dl>

      <p v-if="game.session.saved" class="card mt-6 font-semibold" role="status">
        {{ fill(t.result.saved, { rank: game.session.saved.rank }) }}
      </p>
      <form v-else class="card mt-6 text-left" @submit.prevent="submit">
        <p class="mb-3 text-sm text-muted">
          {{ fill(t.result.estimated, { rank: game.result.estimated_rank }) }}
        </p>
        <label class="mb-2 block font-semibold" for="player-name">{{ t.result.nameLabel }}</label>
        <div class="flex gap-2">
          <input
            id="player-name"
            v-model="name"
            class="min-h-12 min-w-0 flex-1 rounded-xl border border-border bg-bg px-4"
            :placeholder="t.result.namePlaceholder"
            minlength="2"
            maxlength="20"
            required
            autocomplete="nickname"
          />
          <button class="btn btn-primary" type="submit" :disabled="saving">
            {{ t.result.save }}
          </button>
        </div>
        <p v-if="saveError" class="mt-2 text-sm text-danger" role="alert">{{ saveError }}</p>
      </form>

      <div class="mt-6 grid gap-3 sm:grid-cols-2">
        <button class="btn btn-primary" type="button" @click="playAgain">{{ t.result.again }}</button>
        <RouterLink class="btn" :to="{ name: 'home' }">{{ t.result.change }}</RouterLink>
      </div>
      <p class="mt-4">
        <RouterLink class="text-muted underline" :to="{ name: 'leaderboard' }">{{
          t.result.leaderboard
        }}</RouterLink>
      </p>
    </template>
  </main>
</template>

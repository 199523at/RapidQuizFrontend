<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'

import CategoryIcon from '../components/CategoryIcon.vue'
import { errorText, t } from '../i18n'
import { useCategoriesStore } from '../stores/categories'
import { useGameStore } from '../stores/game'
import { themeBySlug, themeVars } from '../theme'

const props = defineProps<{ slug: string }>()
const router = useRouter()
const game = useGameStore()
const categories = useCategoriesStore()
const theme = computed(() => themeBySlug(props.slug))
const count = ref(3)
let timer: ReturnType<typeof setInterval> | undefined
let left = false

onMounted(async () => {
  categories.load()
  const counted = new Promise<void>((resolve) => {
    timer = setInterval(() => {
      if (--count.value === 0) {
        clearInterval(timer)
        resolve()
      }
    }, 1000)
  })
  // Soru ancak geri sayim bitince istenir; sure bu ekranda baslamaz.
  await Promise.all([game.start(props.slug), counted])
  if (!left && game.session) await router.replace({ name: 'question' })
})

onUnmounted(() => {
  left = true
  clearInterval(timer)
})
</script>

<template>
  <main class="page text-center" :style="themeVars(theme)">
    <span class="tile inline-grid h-20 w-20 place-items-center rounded-3xl">
      <CategoryIcon :theme="theme" class="h-11 w-11" />
    </span>
    <h1 class="mt-4 font-display text-3xl font-bold">{{ categories.nameOf(slug) }}</h1>

    <div v-if="game.phase === 'error'" class="mt-10" role="alert">
      <p class="mb-4">{{ errorText(game.error) }}</p>
      <RouterLink class="btn" :to="{ name: 'home' }">{{ t.leaderboard.home }}</RouterLink>
    </div>
    <p v-else class="my-8" aria-live="assertive">
      <span
        :key="count"
        class="pop shockwave tile inline-grid h-40 w-40 place-items-center rounded-full font-display text-8xl font-bold"
        >{{ count || '…' }}</span
      >
    </p>

    <ul class="card mx-auto max-w-md list-none space-y-3 text-left">
      <li v-for="(rule, index) in t.countdown.rules" :key="rule" class="flex gap-3">
        <span aria-hidden="true">{{ ['⏱️', '🎯', '⌨️'][index] }}</span>
        <span class="text-muted">{{ rule }}</span>
      </li>
    </ul>
  </main>
</template>

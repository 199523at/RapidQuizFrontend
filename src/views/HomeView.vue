<script setup lang="ts">
import { onMounted, ref } from 'vue'

import { getLeaderboard } from '../api/endpoints'
import type { LeaderboardRow } from '../api/types'
import AppLogo from '../components/AppLogo.vue'
import CategoryCard from '../components/CategoryCard.vue'
import { t } from '../i18n'
import { useCategoriesStore } from '../stores/categories'

const categories = useCategoriesStore()
const top = ref<LeaderboardRow[]>([])

onMounted(async () => {
  categories.load()
  try {
    top.value = (await getLeaderboard('')).slice(0, 3)
  } catch {
    // Onizleme istege bagli: alinamazsa gosterilmez.
  }
})
</script>

<template>
  <main class="page !max-w-5xl">
    <nav class="flex items-center justify-between">
      <AppLogo />
      <RouterLink class="btn" :to="{ name: 'leaderboard' }">🏆 {{ t.home.leaderboard }}</RouterLink>
    </nav>

    <header class="py-12 text-center sm:py-16">
      <p class="chip rise mb-5">⚡ {{ t.home.badge }}</p>
      <h1 class="rise m-0 font-display text-4xl leading-tight font-bold sm:text-6xl">
        {{ t.home.headline }}
        <span class="gradient-text block">{{ t.home.highlight }}</span>
      </h1>
      <p class="rise mt-4 text-lg text-muted" style="--i: 2">{{ t.app.slogan }}</p>
    </header>

    <h2 class="mb-4 font-display text-xl font-bold">{{ t.home.pick }}</h2>
    <div v-if="categories.failed" class="text-center" role="alert">
      <p class="mb-4">{{ t.errors.network }}</p>
      <button class="btn" type="button" @click="categories.load">{{ t.home.retry }}</button>
    </div>
    <p v-else-if="!categories.list.length" class="text-center text-muted">{{ t.home.loading }}</p>
    <ul v-else class="m-0 flex list-none flex-wrap justify-center gap-4 p-0">
      <li
        v-for="(category, index) in categories.list"
        :key="category.slug"
        :style="{ '--i': index + 2 }"
        class="rise w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]"
      >
        <CategoryCard :category="category" />
      </li>
    </ul>

    <section class="mt-14 grid gap-4 sm:grid-cols-3">
      <div v-for="(step, index) in t.home.steps" :key="step.title" class="card rise" :style="{ '--i': index + 7 }">
        <span class="gradient-text font-display text-3xl font-bold">{{ index + 1 }}</span>
        <h3 class="mt-2 mb-1 font-display text-lg font-bold">{{ step.title }}</h3>
        <p class="m-0 text-sm text-muted">{{ step.text }}</p>
      </div>
    </section>

    <section v-if="top.length" class="card mt-4">
      <h2 class="mt-0 mb-3 font-display text-lg font-bold">{{ t.home.champions }}</h2>
      <ol class="m-0 grid list-none gap-2 p-0 sm:grid-cols-3">
        <li v-for="(row, index) in top" :key="row.id" class="flex items-center gap-3 rounded-2xl bg-black/20 p-3">
          <span class="text-2xl" aria-hidden="true">{{ ['🥇', '🥈', '🥉'][index] }}</span>
          <span class="min-w-0 flex-1 font-semibold break-all">{{ row.player_name }}</span>
          <span class="font-display font-bold tabular-nums">{{ row.score }}</span>
        </li>
      </ol>
    </section>
  </main>
</template>

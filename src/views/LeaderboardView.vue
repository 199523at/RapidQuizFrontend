<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

import { errorCode } from '../api/client'
import { getLeaderboard } from '../api/endpoints'
import type { LeaderboardRow } from '../api/types'
import AppLogo from '../components/AppLogo.vue'
import ScoreTable from '../components/ScoreTable.vue'
import { errorText, fill, t } from '../i18n'
import { useCategoriesStore } from '../stores/categories'
import { useGameStore } from '../stores/game'

const categories = useCategoriesStore()
const game = useGameStore()
const tab = ref('')
const rows = ref<LeaderboardRow[] | null>(null)
const error = ref('')

const saved = computed(() => game.session?.saved)

// Top 10 disinda kalan oyuncuya kendi sirasi gosterilir.
const ownRank = computed(() => {
  if (!saved.value || !rows.value) return null
  if (rows.value.some((row) => row.id === saved.value!.entry_id)) return null
  if (!tab.value) return saved.value.rank
  return tab.value === game.session?.category ? saved.value.category_rank : null
})

async function select(slug: string) {
  tab.value = slug
  rows.value = null
  error.value = ''
  try {
    const reply = await getLeaderboard(slug)
    if (tab.value === slug) rows.value = reply
  } catch (cause) {
    if (tab.value === slug) error.value = errorText(errorCode(cause))
  }
}

onMounted(() => {
  categories.load()
  select('')
})
</script>

<template>
  <main class="page">
    <AppLogo />
    <h1 class="my-6 text-center font-display text-4xl font-bold">
      🏆 <span class="gradient-text">{{ t.leaderboard.title }}</span>
    </h1>

    <div class="mb-6 flex flex-wrap justify-center gap-2">
      <button
        v-for="item in [{ slug: '', name: t.leaderboard.all }, ...categories.list]"
        :key="item.slug"
        type="button"
        class="cursor-pointer rounded-full border px-4 py-2 text-sm"
        :class="tab === item.slug ? 'border-accent bg-accent text-bg' : 'border-border bg-surface'"
        :aria-pressed="tab === item.slug"
        @click="select(item.slug)"
      >
        {{ item.name }}
      </button>
    </div>

    <div v-if="error" class="text-center" role="alert">
      <p class="mb-4">{{ error }}</p>
      <button class="btn" type="button" @click="select(tab)">{{ t.home.retry }}</button>
    </div>
    <template v-else-if="rows">
      <p v-if="!rows.length" class="text-center text-muted">{{ t.leaderboard.empty }}</p>
      <ScoreTable
        v-else
        :rows="rows"
        :own-id="saved?.entry_id"
        :category-name="categories.nameOf"
      />
      <p v-if="ownRank" class="card mt-4 text-center font-semibold">
        {{ fill(t.leaderboard.yourRank, { rank: ownRank }) }}
      </p>
    </template>

    <p class="mt-8 text-center">
      <RouterLink class="btn" :to="{ name: 'home' }">{{ t.leaderboard.home }}</RouterLink>
    </p>
  </main>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import type { LeaderboardRow } from '../api/types'
import { t } from '../i18n'
import { themeBySlug } from '../theme'

const props = defineProps<{
  rows: LeaderboardRow[]
  ownId?: number
  categoryName: (slug: string) => string
}>()

const MEDALS = ['#fbbf24', '#cbd5e1', '#d97757']
// Kursu gorunumu: 2., 1., 3.
const podium = computed(() =>
  [props.rows[1], props.rows[0], props.rows[2]].filter((row) => row !== undefined),
)
const rest = computed(() => props.rows.slice(3))
</script>

<template>
  <ol class="m-0 flex list-none items-end justify-center gap-3 p-0">
    <li
      v-for="row in podium"
      :key="row.id"
      class="card rise flex min-w-0 flex-1 flex-col items-center !px-2 text-center"
      :style="{ '--i': (4 - row.rank) * 2 }"
      :class="[
        row.rank === 1 ? '!pt-8 !pb-8' : row.rank === 2 ? '!py-5' : '!py-3',
        row.id === ownId && '!border-accent !bg-accent/25',
      ]"
      :data-own="row.id === ownId || undefined"
    >
      <span
        class="grid h-11 w-11 place-items-center rounded-full font-display text-xl font-bold text-bg"
        :style="{ background: MEDALS[row.rank - 1] }"
        >{{ row.rank }}</span
      >
      <span class="mt-2 w-full font-semibold break-words">{{ row.player_name }}</span>
      <span class="font-display text-2xl font-bold tabular-nums">{{ row.score }}</span>
      <span class="text-xs text-muted">{{ categoryName(row.category) }}</span>
    </li>
  </ol>

  <ol v-if="rest.length" class="mt-4 list-none space-y-2 p-0">
    <li
      v-for="(row, index) in rest"
      :key="row.id"
      :style="{ '--i': index + 7 }"
      class="card rise flex items-center gap-4 !px-4 !py-3"
      :class="row.id === ownId && '!border-accent !bg-accent/25'"
      :data-own="row.id === ownId || undefined"
    >
      <span class="w-7 font-display font-bold text-muted tabular-nums">{{ row.rank }}</span>
      <span class="h-3 w-3 shrink-0 rounded-full" :style="{ background: themeBySlug(row.category).from }" />
      <span class="min-w-0 flex-1">
        <span class="block font-semibold break-all">{{ row.player_name }}</span>
        <span class="text-xs text-muted">
          {{ categoryName(row.category) }} · {{ row.correct_count }} {{ t.leaderboard.correct }}
        </span>
      </span>
      <span class="font-display text-lg font-bold tabular-nums">{{ row.score }}</span>
    </li>
  </ol>
</template>

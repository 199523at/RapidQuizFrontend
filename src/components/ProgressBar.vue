<script setup lang="ts">
import { fill, t } from '../i18n'

/** outcomes: onceki sorularin sunucudan gelen sonucu (yalnizca gosterim). */
defineProps<{ position: number; total: number; outcomes: Record<number, boolean> }>()
</script>

<template>
  <div>
    <span class="font-display font-bold tabular-nums">{{
      fill(t.question.progress, { position, total })
    }}</span>
    <div class="mt-2 flex gap-1" aria-hidden="true">
      <span
        v-for="n in total"
        :key="n"
        class="h-2 flex-1 rounded-full"
        :class="
          n in outcomes
            ? outcomes[n]
              ? 'bg-success'
              : 'bg-danger'
            : n === position
              ? 'bg-white'
              : 'bg-white/15'
        "
      />
    </div>
  </div>
</template>

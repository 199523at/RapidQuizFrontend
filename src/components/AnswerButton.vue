<script setup lang="ts">
import BurstFx from './BurstFx.vue'

export type AnswerState = 'idle' | 'selected' | 'correct' | 'wrong' | 'dimmed'

defineProps<{ index: number; text: string; state: AnswerState; disabled: boolean }>()
defineEmits<{ choose: [] }>()

// Renk yalnizca siklari ayirt etmek icin; dogru/yanlis ayrica isaretle gosterilir.
const COLORS = ['#0284c7', '#7c3aed', '#c2410c', '#be185d']
</script>

<template>
  <button
    type="button"
    class="answer flex min-h-20 w-full cursor-pointer items-center gap-4 rounded-2xl px-4 py-3 text-left text-lg font-semibold disabled:cursor-default"
    :class="`answer-${state}`"
    :style="{ '--c': COLORS[index], '--i': index }"
    :data-state="state"
    :disabled="disabled"
    @click="$emit('choose')"
  >
    <kbd class="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-black/25 font-display text-base">
      {{ state === 'correct' ? '✓' : state === 'wrong' ? '✕' : index + 1 }}
    </kbd>
    <span>{{ text }}</span>
    <BurstFx v-if="state === 'correct'" />
  </button>
</template>

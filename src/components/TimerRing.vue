<script setup lang="ts">
import { computed } from 'vue'

import { t } from '../i18n'

const WARNING_MS = 1500
const CIRCUMFERENCE = 2 * Math.PI * 44
const props = defineProps<{ remaining: number; limit: number }>()
const offset = computed(() => CIRCUMFERENCE * (1 - props.remaining / props.limit))
const urgent = computed(() => props.remaining <= WARNING_MS)
const seconds = computed(() => Math.ceil(props.remaining / 1000))
</script>

<template>
  <div
    class="relative h-20 w-20 shrink-0"
    :class="urgent ? 'urgent-ring text-danger' : 'text-accent'"
    role="progressbar"
    :aria-label="t.question.timeLeft"
    aria-valuemin="0"
    :aria-valuemax="Math.round(limit / 1000)"
    :aria-valuenow="seconds"
  >
    <svg viewBox="0 0 100 100" class="h-full w-full -rotate-90" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="none" stroke="rgb(255 255 255 / 0.12)" stroke-width="9" />
      <circle
        data-test="timer-fill"
        cx="50"
        cy="50"
        r="44"
        fill="none"
        stroke="currentColor"
        stroke-width="9"
        stroke-linecap="round"
        :stroke-dasharray="CIRCUMFERENCE"
        :stroke-dashoffset="offset"
      />
    </svg>
    <span
      class="absolute inset-0 grid place-items-center font-display text-2xl font-bold tabular-nums"
      >{{ seconds }}</span
    >
  </div>
</template>

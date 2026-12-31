<script setup lang="ts">
import type { Theme } from '../theme'

defineProps<{ theme: Theme }>()
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="theme.icon" />
  </svg>
</template>

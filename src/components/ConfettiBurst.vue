<script setup lang="ts">
const COLORS = ['#8b7cff', '#34d399', '#fbbf24', '#38bdf8', '#fb7185']
const pieces = Array.from({ length: 60 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  background: COLORS[i % COLORS.length],
  animationDelay: `${(i % 12) * 0.08}s`,
  animationDuration: `${2 + (i % 5) * 0.3}s`,
}))
</script>

<template>
  <div class="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
    <span v-for="(piece, i) in pieces" :key="i" class="confetti" :style="piece" />
  </div>
</template>

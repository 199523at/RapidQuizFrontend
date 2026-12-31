<script setup lang="ts">
const COLORS = ['#34d399', '#fbbf24', '#ffffff', '#38bdf8']
const sparks = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2
  const distance = 60 + (i % 3) * 30
  return {
    '--x': `${Math.cos(angle) * distance * 1.6}px`,
    '--y': `${Math.sin(angle) * distance}px`,
    background: COLORS[i % COLORS.length],
  }
})
</script>

<template>
  <span class="pointer-events-none absolute top-1/2 left-1/2 z-10" aria-hidden="true">
    <span v-for="(spark, i) in sparks" :key="i" class="spark" :style="spark" />
  </span>
</template>
